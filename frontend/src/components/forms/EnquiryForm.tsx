"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

const f = "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
export default function EnquiryForm({ slug }: { slug: string }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [done, setDone] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    const body = { slug, name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone"), message: fd.get("message"), consent: fd.get("consent") === "on", website: fd.get("website") };
    try { const r = await fetch("/api/property/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (r.ok) setDone(true); else setErr(j.error ?? "Something went wrong."); }
    catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  if (done) return <div role="status" className="rounded-2xl bg-emerald-50 p-6 text-center"><CheckCircle2 className="mx-auto text-emerald-600" size={32} /><p className="mt-2 font-bold text-navy-900">Enquiry sent</p><p className="mt-1 text-sm text-slate-600">The owner or agent can now contact you.</p></div>;
  return (
    <form onSubmit={submit} className="space-y-3">
      <input name="name" required minLength={2} maxLength={80} placeholder="Your name" aria-label="Your name" autoComplete="name" className={f} />
      <input name="email" type="email" required maxLength={120} placeholder="Email" aria-label="Email" autoComplete="email" className={f} />
      <input name="phone" type="tel" inputMode="tel" maxLength={15} placeholder="Phone (optional)" aria-label="Phone" autoComplete="tel" className={f} />
      <textarea name="message" required minLength={10} maxLength={1000} rows={4} placeholder="I am interested in this property. Please contact me." aria-label="Message" className={`${f} h-auto py-2.5`} />
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true"><label>Website<input name="website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="flex items-start gap-2 text-xs text-slate-600"><input type="checkbox" name="consent" required className="mt-0.5 h-4 w-4" />I agree that my name, email and phone may be shared with the owner or agent of this property so that they can contact me.</label>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
      <button disabled={busy} className="btn-primary w-full disabled:opacity-60">{busy ? "Sending..." : "Contact owner / agent"}</button>
    </form>
  );
}
