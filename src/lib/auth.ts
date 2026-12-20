import { cookies } from "next/headers";
import { createHmac, createHash, timingSafeEqual } from "crypto";
import bcrypt from "bcryptjs";
import { prisma } from "./db";

const COOKIE = "tmks_session";
const MAX_AGE = 60 * 60 * 24 * 7; // 7 days

// Stateless signed session cookie. On serverless (Vercel) each instance has
// its own ephemeral SQLite copy, so DB-stored sessions randomly disappear
// between requests and admin pages fail to load. Instead the cookie carries
// userId + expiry signed with a key derived from the user's password hash
// (identical in every seeded DB copy; changing the password invalidates
// existing sessions). No session table lookup needed.
function sign(userId: number, exp: number, passwordHash: string): string {
  const key = createHash("sha256").update(passwordHash).digest();
  return createHmac("sha256", key).update(`${userId}.${exp}`).digest("hex");
}

export async function login(email: string, password: string) {
  const user = await prisma.user.findUnique({ where: { email: email.trim().toLowerCase() } });
  if (!user) return null;
  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) return null;
  const exp = Date.now() + MAX_AGE * 1000;
  const token = `${user.id}.${exp}.${sign(user.id, exp, user.passwordHash)}`;
  const store = await cookies();
  store.set(COOKIE, token, {
    httpOnly: true, sameSite: "lax", path: "/", maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
  return user;
}

export async function logout() {
  const store = await cookies();
  store.delete(COOKIE);
}

export async function currentUser() {
  const store = await cookies();
  const token = store.get(COOKIE)?.value;
  if (!token) return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  const [userIdStr, expStr, sig] = parts;
  const userId = Number(userIdStr);
  const exp = Number(expStr);
  if (!Number.isInteger(userId) || !Number.isFinite(exp) || exp < Date.now()) return null;
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user) return null;
  const expected = sign(userId, exp, user.passwordHash);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  return user;
}

export async function requireUser() {
  const user = await currentUser();
  if (!user) throw new Error("UNAUTHORIZED");
  return user;
}

export async function requireAdmin() {
  const user = await requireUser();
  if (user.role !== "ADMIN") throw new Error("FORBIDDEN");
  return user;
}
