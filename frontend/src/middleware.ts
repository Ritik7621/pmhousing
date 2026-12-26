import { NextResponse, type NextRequest } from "next/server";

const BACKEND_URL = (process.env.BACKEND_URL ?? "http://localhost:4000").replace(/\/$/, "");

// /admin pages are only for ONE person (decided by the backend: role "admin" + the email in its ADMIN_EMAIL).
// Everybody else sees a normal "not found" page, so the admin panel looks like it does not exist.
// The one exception is /admin/login, which has to be reachable so that the admin can sign in.
// (/api/admin/* is protected by the backend itself.)
export async function middleware(req: NextRequest) {
  let ok = false;
  const cookie = req.headers.get("cookie");
  if (cookie?.includes("pm_token")) {
    try {
      const r = await fetch(`${BACKEND_URL}/api/auth/me`, { headers: { cookie }, cache: "no-store" });
      ok = !!(await r.json()).user?.isAdmin;
    } catch { ok = false; }
  }
  if (req.nextUrl.pathname === "/admin/login") return ok ? NextResponse.redirect(new URL("/admin", req.url)) : NextResponse.next();
  if (ok) return NextResponse.next();
  return NextResponse.rewrite(new URL("/page-not-found", req.url), { status: 404 });
}
export const config = { matcher: ["/admin/:path*"] };
