"use client";
import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setMsg(null);
    try {
      const r = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, consent }) });
      const j = await r.json();
      setMsg({ ok: r.ok, text: r.ok ? "Subscribed. Thank you!" : j.error ?? "Something went wrong." });
      if (r.ok) setEmail("");
    } catch { setMsg({ ok: false, text: "Network error. Please try again." }); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="mx-auto max-w-xl">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="nl-email" className="sr-only">Email address</label>
        <input id="nl-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com"
          className="flex-1 rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm" />
        <button disabled={busy || !consent} className="rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50">{busy ? "Subscribing..." : "Subscribe"}</button>
      </div>
      <label className="mt-3 flex items-start gap-2 text-left text-xs text-slate-600">
        <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5" />
        I agree to receive occasional emails from PMHousing and accept the Privacy Policy. I can unsubscribe any time.
      </label>
      {msg && <p role="status" className={`mt-3 text-sm ${msg.ok ? "text-emerald-700" : "text-red-600"}`}>{msg.text}</p>}
    </form>
  );
}
