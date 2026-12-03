import { cookies } from "next/headers";
import { BACKEND_URL } from "./api";

export type Session = { name?: string; email: string; role: string; isAdmin: boolean };

// Asks the backend who is logged in (it owns the JWT secret, the frontend never sees it)
export async function getSession(): Promise<Session | null> {
  const cookie = cookies().toString();
  if (!cookie.includes("pm_token")) return null;
  try {
    const r = await fetch(`${BACKEND_URL}/api/auth/me`, { headers: { cookie }, cache: "no-store" });
    return (await r.json()).user ?? null;
  } catch { return null; }
}
