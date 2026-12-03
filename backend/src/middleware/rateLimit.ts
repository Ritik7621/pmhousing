import type { Request } from "express";

// Simple in-memory limiter. Fine for one server; use Redis when you scale to several servers.
const hits = new Map<string, { count: number; reset: number }>();

export function rateLimit(key: string, limit = 10, windowMs = 60_000) {
  const now = Date.now();
  const h = hits.get(key);
  if (!h || h.reset < now) { hits.set(key, { count: 1, reset: now + windowMs }); return true; }
  h.count++;
  return h.count <= limit;
}

// The frontend proxy forwards the visitor's IP in x-forwarded-for
export const clientIp = (req: Request) =>
  (req.headers["x-forwarded-for"] as string | undefined)?.split(",")[0].trim() ?? req.ip ?? "local";
