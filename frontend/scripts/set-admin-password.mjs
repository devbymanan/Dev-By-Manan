// Sets a new password for an existing admin user.
//
// Run from the frontend folder:   node scripts/set-admin-password.mjs
//
// It updates whichever database DATABASE_URL in .env.local points to.
// The password is typed at a hidden prompt, so it never ends up in your
// shell history, and only its bcrypt hash is stored.
import { existsSync } from "node:fs";
import { createInterface } from "node:readline";
import { Writable } from "node:stream";
import { neon } from "@neondatabase/serverless";
import bcrypt from "bcryptjs";

const MIN_LENGTH = 16;
const MAX_BYTES = 72; // bcrypt ignores everything after 72 bytes

// Echoes typing normally, except while `muted` is on (password prompts).
let muted = false;
const output = new Writable({
  write(chunk, encoding, done) {
    if (!muted) process.stdout.write(chunk, encoding);
    done();
  },
});

const rl = createInterface({ input: process.stdin, output, terminal: true });

function ask(question, { hidden = false } = {}) {
  return new Promise((resolve) => {
    // readline redraws the line, so it must know the prompt or it erases it.
    // While muted it can't draw anything, so print hidden prompts directly.
    if (hidden) process.stdout.write(question);
    muted = hidden;
    rl.question(hidden ? "" : question, (answer) => {
      muted = false;
      if (hidden) process.stdout.write("\n");
      resolve(answer);
    });
  });
}

async function main() {
  if (existsSync(".env.local")) process.loadEnvFile(".env.local");
  const url = process.env.DATABASE_URL?.trim().replace(/^["']|["']$/g, "");
  if (!url) throw new Error("DATABASE_URL is not set. Run this from the frontend folder.");
  console.log(`Database: ${new URL(url).hostname}`);

  const username = (await ask("Admin username: ")).trim();
  const password = await ask(`New password (${MIN_LENGTH}+ characters, hidden): `, { hidden: true });
  if (password.length < MIN_LENGTH) throw new Error(`Password must be at least ${MIN_LENGTH} characters.`);
  if (Buffer.byteLength(password) > MAX_BYTES) throw new Error(`Password must be at most ${MAX_BYTES} bytes.`);
  const again = await ask("Type it again: ", { hidden: true });
  if (password !== again) throw new Error("The two passwords do not match.");

  const hash = await bcrypt.hash(password, 12);
  const sql = neon(url);
  const rows = await sql`
    UPDATE admin_users SET password_hash = ${hash}
    WHERE LOWER(username) = LOWER(${username})
    RETURNING username
  `;
  if (rows.length === 0) throw new Error(`No admin user named "${username}". Nothing was changed.`);
  console.log(`Password updated for ${rows[0].username}.`);
}

main()
  .catch((error) => {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  })
  .finally(() => rl.close());
