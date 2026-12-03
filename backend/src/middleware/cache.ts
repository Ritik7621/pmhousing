import type { NextFunction, Request, Response } from "express";

// In-memory cache for PUBLIC read-only endpoints. Repeat visitors get the answer without touching MongoDB.
// It is emptied whenever the admin changes something (see services/revalidate.ts).
const store = new Map<string, { body: unknown; exp: number }>();
const MAX_ENTRIES = 500;

export function cacheFor(seconds: number) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.method !== "GET") return next();
    const key = req.originalUrl;
    const hit = store.get(key);
    if (hit && hit.exp > Date.now()) {
      res.set("X-Cache", "HIT");
      return res.json(hit.body);
    }
    const send = res.json.bind(res);
    res.json = (body: any) => {
      if (res.statusCode === 200) {
        if (store.size >= MAX_ENTRIES) store.delete(store.keys().next().value as string);
        store.set(key, { body, exp: Date.now() + seconds * 1000 });
      }
      return send(body);
    };
    next();
  };
}

export const clearCache = () => store.clear();
