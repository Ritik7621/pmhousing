"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function MessageActions({ id, status, email }: { id: string; status: string; email: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function call(method: "PATCH" | "DELETE") {
    if (method === "DELETE" && !window.confirm("Delete this message? This cannot be undone.")) return;
    setBusy(true);
    await fetch(`/api/admin/messages/${id}`, { method, headers: { "Content-Type": "application/json" }, body: method === "PATCH" ? JSON.stringify({ status: status === "new" ? "read" : "new" }) : undefined });
    setBusy(false); router.refresh();
  }
  return (
    <div className="mt-4 flex flex-wrap gap-2">
      <a href={`mailto:${email}`} className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800">Reply</a>
      <button disabled={busy} onClick={() => call("PATCH")} className="rounded-lg border px-3 py-1.5 text-xs font-medium hover:bg-slate-50">{status === "new" ? "Mark as read" : "Mark as new"}</button>
      <button disabled={busy} onClick={() => call("DELETE")} className="rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
    </div>
  );
}
