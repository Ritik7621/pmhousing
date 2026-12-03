import { cookies } from "next/headers";

export const BACKEND_URL = (process.env.BACKEND_URL ?? "http://localhost:4000").replace(/\/$/, "");

type Params = Record<string, string | number | boolean | undefined | null>;

function url(path: string, params?: Params) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(params ?? {})) if (v !== undefined && v !== null && v !== "") qs.set(k, String(v));
  const s = qs.toString();
  return `${BACKEND_URL}${path}${s ? `?${s}` : ""}`;
}

// Public data: cached for 2 minutes. The backend calls /internal/revalidate after an admin change to clear it at once.
export async function apiGet<T>(path: string, params?: Params): Promise<T> {
  const r = await fetch(url(path, params), { next: { revalidate: 120, tags: ["content"] } });
  if (!r.ok) throw new Error(`API ${path} failed (${r.status})`);
  return r.json();
}

// Same, but a 404 gives null (for "page not found" cases)
export async function apiGetOrNull<T>(path: string, params?: Params): Promise<T | null> {
  const r = await fetch(url(path, params), { next: { revalidate: 120, tags: ["content"] } });
  if (r.status === 404) return null;
  if (!r.ok) throw new Error(`API ${path} failed (${r.status})`);
  return r.json();
}

// Admin data: never cached, and the visitor's login cookie is passed on to the backend.
export async function adminGet<T>(path: string, params?: Params): Promise<T | null> {
  const r = await fetch(url(path, params), { cache: "no-store", headers: { cookie: cookies().toString() } });
  if (r.status === 404 || r.status === 400) return null;
  if (!r.ok) throw new Error(`API ${path} failed (${r.status})`);
  return r.json();
}
