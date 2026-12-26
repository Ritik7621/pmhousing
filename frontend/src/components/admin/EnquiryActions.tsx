"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function EnquiryActions({ id, status, email, name }: { id: string; status: string; email: string; name: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  async function call(method: "PATCH" | "DELETE", body?: object) { setBusy(true); await fetch(`/api/admin/enquiries/${id}`, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined }); setBusy(false); router.refresh(); }
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <a href={`mailto:${email}`} className="rounded-lg bg-blue-700 px-2.5 py-1 text-xs font-semibold text-white hover:bg-blue-800">Reply by email</a>
      {status !== "read" && <button disabled={busy} onClick={() => call("PATCH", { status: "read" })} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Mark as contacted</button>}
      {status !== "closed" && <button disabled={busy} onClick={() => call("PATCH", { status: "closed" })} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Close</button>}
      {status !== "new" && <button disabled={busy} onClick={() => call("PATCH", { status: "new" })} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">Mark as new</button>}
      <button disabled={busy} onClick={() => { if (window.confirm(`Delete the enquiry from ${name}? This cannot be undone.`)) call("DELETE"); }} className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
    </div>
  );
}
