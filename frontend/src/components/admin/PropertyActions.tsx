"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function PropertyActions({ id, title, status }: { id: string; title: string; status: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function set(s: string) { setBusy(true); await fetch(`/api/admin/properties/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ status: s }) }); setBusy(false); router.refresh(); }
  async function del() { if (!window.confirm(`Delete "${title}" and its enquiries? This cannot be undone.`)) return; setBusy(true); await fetch(`/api/admin/properties/${id}`, { method: "DELETE" }); setBusy(false); router.refresh(); }
  return (
    <div className="flex flex-wrap gap-2">
      <Link href={`/admin/properties/${id}`} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Edit</Link>
      {status !== "approved" && <button disabled={busy} onClick={() => set("approved")} className="rounded-lg bg-emerald-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-emerald-700">Approve</button>}
      {status !== "rejected" && <button disabled={busy} onClick={() => set("rejected")} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Reject</button>}
      <button disabled={busy} onClick={del} className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
    </div>
  );
}
