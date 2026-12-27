import { neon } from "@neondatabase/serverless";

export function getDb() {
  const rawUrl = process.env.DATABASE_URL;
  if (!rawUrl) {
    throw new Error("DATABASE_URL environment variable is not defined");
  }
  const databaseUrl = rawUrl.trim().replace(/^["']|["']$/g, "");
  // Neon runs each query over fetch, and Next.js 14 can cache fetch responses.
  // Never cache them, or the site and CMS form show old content after an edit.
  return neon(databaseUrl, { fetchOptions: { cache: "no-store" } });
}

