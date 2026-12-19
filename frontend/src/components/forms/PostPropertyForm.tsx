"use client";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";
import { SELL_DOCS } from "@/lib/sellDocs";

const f = "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
const L = ({ id, children }: { id: string; children: React.ReactNode }) => <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{children}</label>;

export default function PostPropertyForm({ defaultName, defaultPurpose = "buy" }: { defaultName: string; defaultPurpose?: "buy" | "rent" }) {
  const [busy, setBusy] = useState(false), [err, setErr] = useState(""), [done, setDone] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    const body: Record<string, FormDataEntryValue> = Object.fromEntries(fd.entries());
    body.documents = fd.getAll("documents").join(",");
    try { const r = await fetch("/api/property", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json().catch(() => ({})); if (r.ok) setDone(true); else setErr(j.error ?? "Something went wrong."); }
    catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  if (done) return <div role="status" className="rounded-2xl bg-emerald-50 p-8 text-center"><CheckCircle2 className="mx-auto text-emerald-600" size={40} /><h2 className="mt-3 text-xl font-bold text-navy-900">Submitted for review</h2><p className="mt-1 text-sm text-slate-600">Your property will appear on the site after our team approves it.</p><a href="/property" className="btn-primary mt-5">Browse properties</a></div>;
  return (
    <form onSubmit={submit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2"><L id="title">Listing title *</L><input id="title" name="title" required minLength={8} maxLength={120} placeholder="e.g. 2 BHK flat near metro" className={f} /></div>
        <div><L id="purpose">For *</L><select id="purpose" name="purpose" defaultValue={defaultPurpose} className={f}><option value="buy">Sale</option><option value="rent">Rent</option></select></div>
        <div><L id="type">Property type *</L><select id="type" name="type" className={f}>{["apartment", "house", "villa", "plot", "commercial"].map((t) => <option key={t} value={t}>{t}</option>)}</select></div>
        <div><L id="city">City *</L><input id="city" name="city" required maxLength={60} className={f} /></div>
        <div><L id="locality">Locality</L><input id="locality" name="locality" maxLength={80} className={f} /></div>
        <div><L id="state">State</L><input id="state" name="state" maxLength={60} className={f} /></div>
        <div><L id="price">Price in Rs (rent: per month) *</L><input id="price" name="price" type="number" inputMode="numeric" min={1} required className={f} /></div>
        <div><L id="bhk">BHK (0 for plot / commercial)</L><input id="bhk" name="bhk" type="number" inputMode="numeric" min={0} max={20} defaultValue={0} className={f} /></div>
        <div><L id="areaSqft">Area in sq ft</L><input id="areaSqft" name="areaSqft" type="number" inputMode="numeric" min={1} className={f} /></div>
        <div><L id="ownerName">Your name *</L><input id="ownerName" name="ownerName" required defaultValue={defaultName} maxLength={80} className={f} /></div>
        <div><L id="ownerType">You are *</L><select id="ownerType" name="ownerType" className={f}><option value="owner">Owner</option><option value="agent">Agent</option><option value="builder">Builder</option></select></div>
        <div className="sm:col-span-2"><L id="reraNumber">RERA number (if applicable)</L><input id="reraNumber" name="reraNumber" maxLength={60} className={f} /></div>
        <div className="sm:col-span-2"><L id="amenities">Amenities (separate with commas)</L><input id="amenities" name="amenities" maxLength={300} placeholder="Parking, Lift, Power backup" className={f} /></div>
        <fieldset className="sm:col-span-2 rounded-xl border border-slate-200 p-4">
          <legend className="px-1 text-sm font-semibold text-slate-800">Papers you have for this property</legend>
          <p className="mb-3 text-xs text-slate-500">Optional. Buyers see which papers you say you have. Nothing is uploaded here, and buyers will still ask to see the originals.</p>
          <div className="grid gap-2 sm:grid-cols-2">{SELL_DOCS.map((d) => <label key={d.key} className="flex items-center gap-2.5 text-sm text-slate-700"><input type="checkbox" name="documents" value={d.key} className="h-4 w-4 rounded border-slate-300 accent-blue-700" />{d.label}</label>)}</div>
        </fieldset>
        <div className="sm:col-span-2"><L id="description">Description</L><textarea id="description" name="description" rows={5} maxLength={2000} className={`${f} h-auto py-2.5`} /></div>
      </div>
      <p className="rounded-xl bg-slate-50 p-3 text-xs text-slate-600">Do not put your phone number or other contact details in the description. Buyers contact you through the enquiry form. Your listing is checked before it is published.</p>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
      <button disabled={busy} className="btn-primary px-8 disabled:opacity-60">{busy ? "Submitting..." : "Submit for review"}</button>
    </form>
  );
}
