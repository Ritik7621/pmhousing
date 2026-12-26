"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { SELL_DOCS } from "@/lib/sellDocs";

const f = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
const L = ({ id, children }: { id: string; children: React.ReactNode }) => <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{children}</label>;

// Admin form to add or edit a property listing
export default function PropertyForm({ id, initial }: { id?: string; initial?: any }) {
  const p = initial ?? {};
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget);
    const body: Record<string, FormDataEntryValue> = Object.fromEntries(fd.entries());
    body.documents = fd.getAll("documents").join(",");
    try {
      const r = await fetch(id ? `/api/admin/properties/${id}` : "/api/admin/properties", { method: id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { router.push("/admin/properties"); router.refresh(); return; }
      setErr(j.error ?? "Could not save.");
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:grid-cols-2">
      <div className="sm:col-span-2"><L id="title">Title *</L><input id="title" name="title" required minLength={8} maxLength={120} defaultValue={p.title} className={f} /></div>
      <div><L id="purpose">For *</L><select id="purpose" name="purpose" defaultValue={p.purpose ?? "buy"} className={f}><option value="buy">Sale</option><option value="rent">Rent</option></select></div>
      <div><L id="type">Property type *</L><select id="type" name="type" defaultValue={p.type ?? "apartment"} className={`${f} capitalize`}>{["apartment", "house", "villa", "plot", "commercial"].map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><L id="city">City *</L><input id="city" name="city" required defaultValue={p.city} className={f} /></div>
      <div><L id="locality">Locality</L><input id="locality" name="locality" defaultValue={p.locality ?? ""} className={f} /></div>
      <div><L id="state">State</L><input id="state" name="state" defaultValue={p.state ?? "Maharashtra"} className={f} /></div>
      <div><L id="price">Price in Rs (rent: per month) *</L><input id="price" name="price" type="number" min={1} required defaultValue={p.price} className={f} /></div>
      <div><L id="bhk">BHK (0 for plot / shop)</L><input id="bhk" name="bhk" type="number" min={0} max={20} defaultValue={p.bhk ?? 0} className={f} /></div>
      <div><L id="areaSqft">Area in sq ft</L><input id="areaSqft" name="areaSqft" type="number" min={1} defaultValue={p.areaSqft ?? ""} className={f} /></div>
      <div><L id="ownerName">Owner / contact name *</L><input id="ownerName" name="ownerName" required defaultValue={p.ownerName} className={f} /></div>
      <div><L id="ownerType">Listed by *</L><select id="ownerType" name="ownerType" defaultValue={p.ownerType ?? "owner"} className={`${f} capitalize`}>{["owner", "agent", "builder"].map((t) => <option key={t}>{t}</option>)}</select></div>
      <div><L id="reraNumber">MahaRERA number</L><input id="reraNumber" name="reraNumber" defaultValue={p.reraNumber ?? ""} className={f} /></div>
      <div className="sm:col-span-2"><L id="amenities">Amenities (separate with commas)</L><input id="amenities" name="amenities" defaultValue={(p.amenities ?? []).join(", ")} className={f} /></div>
      <fieldset className="rounded-xl border border-slate-200 p-4 sm:col-span-2">
        <legend className="px-1 text-sm font-semibold text-slate-800">Papers the seller has</legend>
        <div className="mt-1 grid gap-2 sm:grid-cols-2">{SELL_DOCS.map((d) => <label key={d.key} className="flex items-center gap-2.5 text-sm text-slate-700"><input type="checkbox" name="documents" value={d.key} defaultChecked={(p.documents ?? []).includes(d.key)} className="h-4 w-4 rounded border-slate-300 accent-blue-700" />{d.label}</label>)}</div>
      </fieldset>
      <div className="sm:col-span-2"><L id="description">Description</L><textarea id="description" name="description" rows={4} maxLength={2000} defaultValue={p.description ?? ""} className={f} /></div>
      <div><L id="status">Listing status *</L><select id="status" name="status" defaultValue={p.status ?? "approved"} className={`${f} capitalize`}><option value="approved">Approved (visible on the website)</option><option value="pending">Pending</option><option value="rejected">Rejected</option></select></div>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 sm:col-span-2">{err}</p>}
      <div className="sm:col-span-2"><button disabled={busy} className="rounded-xl bg-blue-700 px-6 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Saving..." : id ? "Save changes" : "Add property"}</button></div>
    </form>
  );
}
