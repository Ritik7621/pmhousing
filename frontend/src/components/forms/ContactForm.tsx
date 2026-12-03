"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const field = "w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
const L = ({ id, children }: { id: string; children: React.ReactNode }) => <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{children}</label>;

export default function ContactForm({ email }: { email: string }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    const body = { name: fd.get("name"), email: fd.get("email"), topic: fd.get("topic"), message: fd.get("message"), consent: fd.get("consent") === "on", website: fd.get("website") };
    try {
      const r = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) setDone(true); else setErr(j.error ?? "Something went wrong. Please try again.");
    } catch { setErr(`Network error. Please try again or email ${email}.`); }
    setBusy(false);
  }

  if (done) return (
    <div role="status" className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
      <CheckCircle2 className="mx-auto text-emerald-600" size={40} />
      <h2 className="mt-3 text-xl font-bold text-navy-900">Message sent</h2>
      <p className="mt-1 text-sm text-slate-600">Thank you for writing to us. We will reply to the email address you gave.</p>
    </div>
  );

  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 lg:self-start">
      <div className="grid gap-4 sm:grid-cols-2">
        <div><L id="c-name">Your name *</L><input id="c-name" name="name" required minLength={2} maxLength={80} autoComplete="name" className={`${field} h-11`} /></div>
        <div><L id="c-email">Email *</L><input id="c-email" name="email" type="email" required maxLength={120} autoComplete="email" className={`${field} h-11`} /></div>
      </div>
      <div>
        <L id="c-topic">What is this about?</L>
        <select id="c-topic" name="topic" defaultValue="general" className={`${field} h-11`}>
          <option value="general">General question</option>
          <option value="correction">Report an error or correction</option>
          <option value="partnership">Partnership or advertising</option>
          <option value="other">Something else</option>
        </select>
      </div>
      <div><L id="c-msg">Message *</L><textarea id="c-msg" name="message" required minLength={10} maxLength={2000} rows={6} className={`${field} py-2.5`} placeholder="If you are reporting an error, please include the page link and the correct information from an official source." /></div>
      {/* Honeypot field for spam bots. Hidden from people and screen readers. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-2.5 text-sm text-slate-600">
        <input type="checkbox" name="consent" required className="mt-1 h-4 w-4" />
        I agree that PMHousing may use my name and email only to reply to this message. Please do not share Aadhaar, PAN or bank details here.
      </label>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
      <button disabled={busy} className="btn-primary px-8 disabled:opacity-60">{busy ? "Sending..." : "Send message"}</button>
    </form>
  );
}
