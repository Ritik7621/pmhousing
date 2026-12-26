import type { NextFunction, Request, Response, CookieOptions } from "express";
import { SignJWT, jwtVerify } from "jose";
import { connectDB, User } from "@pmhousing/database";
import { env } from "../config/env";

export const COOKIE = "pm_token";

export type Session = { id: string; email: string; role: string; name?: string };

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace Express {
    interface Request { admin?: Session }
  }
}

const secret = () => {
  if (!env.jwtSecret || env.jwtSecret.length < 16) throw new Error("JWT_SECRET missing or too short (backend/.env)");
  return new TextEncoder().encode(env.jwtSecret);
};

export const cookieOptions: CookieOptions = {
  httpOnly: true,
  secure: env.isProd,
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 3600 * 1000,
};

// The admin signs in for a shorter time than a normal user
export const ADMIN_SESSION = "8h";
export const adminCookieOptions: CookieOptions = { ...cookieOptions, maxAge: 8 * 3600 * 1000 };

export async function signToken(s: Session, expiresIn = "7d") {
  return new SignJWT({ email: s.email, role: s.role, name: s.name })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(s.id)
    .setExpirationTime(expiresIn)
    .sign(secret());
}

export async function verifyToken(token?: string): Promise<Session | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: String(payload.sub), email: String(payload.email), role: String(payload.role), name: payload.name ? String(payload.name) : undefined };
  } catch { return null; }
}

export const getSession = (req: Request) => verifyToken(req.cookies?.[COOKIE]);

export function isAdminSession(s: Session | null) {
  return !!s && !!env.adminEmail && s.role === "admin" && s.email.toLowerCase() === env.adminEmail;
}

// Guard for /api/admin/*. Everybody else gets a plain "not found", so the admin API looks like it does not exist.
export async function requireAdmin(req: Request, res: Response, next: NextFunction) {
  const s = await getSession(req);
  if (!isAdminSession(s)) return res.status(404).json({ error: "Not found" });
  // The account must still exist and must not be disabled, even if the token is still valid
  await connectDB();
  if (!(await User.exists({ _id: s!.id, disabled: { $ne: true } }))) return res.status(404).json({ error: "Not found" });
  req.admin = s!;
  next();
}
