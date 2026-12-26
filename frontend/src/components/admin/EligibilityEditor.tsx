"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import RulesEditor, { type Rule } from "./RulesEditor";

export default function EligibilityEditor({ id, initial }: { id: string; initial: Rule[] }) {
  const [rules, setRules] = useState<Rule[]>(initial);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const router = useRouter();
  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    try {
      const r = await fetch(`/api/admin/eligibility/${id}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rules }) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { setMsg({ ok: true, text: "Saved. The Eligibility Checker now uses these rules." }); router.refresh(); } else setMsg({ ok: false, text: j.error ?? "Could not save." });
    } catch { setMsg({ ok: false, text: "Network error. Please try again." }); }
    setBusy(false);
  }
  return (
    <form onSubmit={save} className="space-y-4">
      <p className="text-xs text-slate-500">Value examples: 18 · 600000 · 18,35 (for between) · buy,build (for in) · true/false. Enter only rules confirmed on the official source.</p>
      <RulesEditor rules={rules} onChange={setRules} />
      {msg && <p role={msg.ok ? "status" : "alert"} className={`rounded-xl p-3 text-sm font-medium ${msg.ok ? "bg-emerald-50 text-emerald-800" : "bg-red-50 text-red-700"}`}>{msg.text}</p>}
      <button disabled={busy} className="rounded-xl bg-blue-700 px-6 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Saving..." : "Save criteria"}</button>
    </form>
  );
}
