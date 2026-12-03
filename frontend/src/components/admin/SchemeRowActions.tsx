"use client";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SchemeRowActions({ id, name, published }: { id: string; name: string; published: boolean }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function toggle() { setBusy(true); await fetch(`/api/admin/schemes/${id}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ published: !published }) }); setBusy(false); router.refresh(); }
  async function del() {
    if (!window.confirm(`Delete "${name}" and its eligibility rules? This cannot be undone.`)) return;
    setBusy(true); await fetch(`/api/admin/schemes/${id}`, { method: "DELETE" }); setBusy(false); router.refresh();
  }
  return (
    <div className="flex flex-wrap gap-2">
      <Link href={`/admin/schemes/${id}`} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Edit</Link>
      <button disabled={busy} onClick={toggle} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">{published ? "Unpublish" : "Publish"}</button>
      <button disabled={busy} onClick={del} className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
    </div>
  );
}
