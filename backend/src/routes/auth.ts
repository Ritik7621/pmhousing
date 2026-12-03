import { Router } from "express";
import { z } from "zod";
import bcrypt from "bcryptjs";
import { connectDB, User } from "@pmhousing/database";
import { COOKIE, cookieOptions, getSession, isAdminSession, signToken } from "../middleware/auth";
import { clientIp, rateLimit } from "../middleware/rateLimit";
import { env } from "../config/env";

export const authRouter = Router();

const loginSchema = z.object({ email: z.string().email(), password: z.string().min(1).max(200) });

const registerSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  password: z.string().min(8, "Password must be at least 8 characters").max(100),
  role: z.enum(["user", "buyer", "owner", "agent"]).default("user"), // admin can never be self-selected
});

authRouter.post("/login", async (req, res) => {
  if (!rateLimit(`login:${clientIp(req)}`, 8, 5 * 60_000)) return res.status(429).json({ error: "Too many attempts. Try again in a few minutes." });
  const p = loginSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Enter a valid email and password." });
  await connectDB();
  const user = await User.findOne({ email: p.data.email.toLowerCase() }).lean<any>();
  const ok = user && (await bcrypt.compare(p.data.password, user.passwordHash));
  if (!ok) return res.status(401).json({ error: "Invalid email or password." });
  const session = { id: String(user._id), email: user.email, role: user.role, name: user.name };
  res.cookie(COOKIE, await signToken(session), cookieOptions);
  res.json({ ok: true, isAdmin: isAdminSession(session) });
});

authRouter.post("/register", async (req, res) => {
  if (!rateLimit(`register:${clientIp(req)}`, 5, 10 * 60_000)) return res.status(429).json({ error: "Too many attempts. Please try again in a few minutes." });
  const p = registerSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: p.error.issues[0].message });
  try {
    await connectDB();
    const email = p.data.email.toLowerCase();
    if (email === env.adminEmail || (await User.exists({ email }))) return res.status(409).json({ error: "This email is already registered. Please log in." });
    const user = await User.create({ name: p.data.name, email, role: p.data.role, passwordHash: await bcrypt.hash(p.data.password, 12) });
    const token = await signToken({ id: String(user._id), email, role: user.role, name: user.name });
    res.cookie(COOKIE, token, cookieOptions);
    res.json({ ok: true, isAdmin: false });
  } catch {
    res.status(500).json({ error: "Could not create your account right now. Please try again." });
  }
});

authRouter.post("/logout", (_req, res) => {
  res.clearCookie(COOKIE, { httpOnly: true, path: "/" });
  res.json({ ok: true });
});

authRouter.get("/me", async (req, res) => {
  const s = await getSession(req);
  res.set("Cache-Control", "no-store");
  res.json({ user: s ? { name: s.name, email: s.email, role: s.role, isAdmin: isAdminSession(s) } : null });
});
