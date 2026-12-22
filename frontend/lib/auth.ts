import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";

// Fail closed: with no secret configured, refuse to sign or verify tokens
// rather than falling back to a default that anyone could read in this repo.
function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error("JWT_SECRET environment variable is not set");
  }
  return secret;
}

export interface AdminPayload {
  sub: number;
  username: string;
}

export function signToken(admin: { id: number; username: string }): string {
  return jwt.sign(
    { sub: admin.id, username: admin.username },
    getSecret(),
    { expiresIn: "12h" }
  );
}

export function verifyAdmin(request: Request): AdminPayload | null {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  const token = authHeader.substring(7);
  // Read outside the try block, so a missing secret surfaces as an error
  // instead of being swallowed and looking like an invalid token.
  const secret = getSecret();
  try {
    const decoded = jwt.verify(token, secret) as unknown as AdminPayload;
    return decoded;
  } catch {
    return null;
  }
}

export async function verifyPassword(
  plain: string,
  hashed: string
): Promise<boolean> {
  return bcrypt.compare(plain, hashed);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}
