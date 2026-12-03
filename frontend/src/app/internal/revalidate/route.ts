import { revalidateTag } from "next/cache";
import { NextResponse } from "next/server";

// Called by the backend after an admin changes content, so visitors see it at once.
export async function POST(req: Request) {
  const secret = process.env.REVALIDATE_SECRET;
  if (!secret || req.headers.get("x-revalidate-secret") !== secret) return NextResponse.json({ error: "Not found" }, { status: 404 });
  revalidateTag("content");
  return NextResponse.json({ ok: true });
}
