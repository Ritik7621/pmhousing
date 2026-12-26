"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

const ROLES = ["user", "buyer", "owner", "agent"];

export default function UserActions({ id, email, role, disabled }: { id: string; email: string; role: string; disabled: boolean }) {
  const router = useRouter(); const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  async function call(method: "PATCH" | "DELETE", body?: object) {
    setBusy(true); setErr("");
    const r = await fetch(`/api/admin/users/${id}`, { method, headers: { "Content-Type": "application/json" }, body: body ? JSON.stringify(body) : undefined });
    if (!r.ok) setErr((await r.json().catch(() => ({}))).error ?? "Could not save.");
    setBusy(false); router.refresh();
  }
  if (role === "admin") return <span className="text-xs text-slate-500">Admin account</span>;
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select aria-label={`Role of ${email}`} disabled={busy} value={role} onChange={(e) => call("PATCH", { role: e.target.value })} className="rounded-lg border border-slate-300 bg-white px-2 py-1 text-xs capitalize">{ROLES.map((r) => <option key={r}>{r}</option>)}</select>
      <button disabled={busy} onClick={() => call("PATCH", { disabled: !disabled })} className="rounded-lg border px-2.5 py-1 text-xs font-medium hover:bg-slate-50">{disabled ? "Enable" : "Disable"}</button>
      <button disabled={busy} onClick={() => { if (window.confirm(`Delete the account ${email}? This cannot be undone.`)) call("DELETE"); }} className="rounded-lg border border-red-200 px-2.5 py-1 text-xs font-medium text-red-700 hover:bg-red-50">Delete</button>
      {err && <span role="alert" className="w-full text-xs text-red-700">{err}</span>}
    </div>
  );
}
