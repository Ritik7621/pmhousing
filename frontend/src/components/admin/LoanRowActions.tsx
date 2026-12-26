"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoanRowActions({ id, name, published }: { id: string; name: string; published: boolean }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function call(method: "PATCH" | "DELETE", body?: object) { setBusy(true); await fetch(`/api/admin/loans/${id}`, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined }); setBusy(false); router.refresh(); }
  return (
    <div className="flex flex-wrap gap-2">
      <Link href={`/admin/loans/${id}`} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Edit</Link>
      <button disabled={busy} onClick={() => call("PATCH", { published: !published })} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">{published ? "Unpublish" : "Publish"}</button>
      <button disabled={busy} onClick={() => { if (window.confirm(`Delete "${name}"? This cannot be undone.`)) call("DELETE"); }} className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
    </div>
  );
}
