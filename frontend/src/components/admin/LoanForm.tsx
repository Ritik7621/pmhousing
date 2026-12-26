"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { LOAN_TYPES } from "@/lib/loanTypes";

const f = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
const L = ({ id, children }: { id: string; children: React.ReactNode }) => <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{children}</label>;
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const lines = (v: string) => v.split("\n").map((x) => x.trim()).filter(Boolean);

export default function LoanForm({ id, initial }: { id?: string; initial?: any }) {
  const p = initial ?? {};
  const [slug, setSlug] = useState<string>(p.slug ?? "");
  const [busy, setBusy] = useState(false), [err, setErr] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const fd = new FormData(e.currentTarget); const v = (k: string) => String(fd.get(k) ?? "");
    const body = {
      name: v("name"), slug: slug || slugify(v("name")), provider: v("provider"), loanType: v("loanType"), summary: v("summary"),
      interestRate: v("interestRate"), maxAmount: v("maxAmount"), tenure: v("tenure"), processingFee: v("processingFee"), eligibility: v("eligibility"),
      features: lines(v("features")), requiredDocuments: lines(v("requiredDocuments")), officialUrl: v("officialUrl"),
      lastVerifiedAt: v("lastVerifiedAt") || null, published: fd.get("published") === "on",
    };
    try {
      const r = await fetch(id ? `/api/admin/loans/${id}` : "/api/admin/loans", { method: id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json().catch(() => ({}));
      if (r.ok) { router.push("/admin/loans"); router.refresh(); return; }
      setErr(j.error ?? "Could not save.");
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }
  return (
    <form onSubmit={submit} className="grid gap-4 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:grid-cols-2">
      <div className="sm:col-span-2"><L id="name">Loan name *</L><input id="name" name="name" required minLength={3} defaultValue={p.name} className={f} placeholder="Example: Home Loan for salaried applicants" /></div>
      <div><L id="provider">Bank or provider *</L><input id="provider" name="provider" required defaultValue={p.provider} className={f} /></div>
      <div><L id="loanType">Type *</L><select id="loanType" name="loanType" defaultValue={p.loanType ?? "home-loan"} className={f}>{LOAN_TYPES.map(([k, label]) => <option key={k} value={k}>{label}</option>)}</select></div>
      <div className="sm:col-span-2"><L id="slug">Slug (web address)</L><input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="Leave empty to create it from the name" className={f} /></div>
      <div className="sm:col-span-2"><L id="summary">Short summary * (max 400 characters)</L><textarea id="summary" name="summary" required minLength={10} maxLength={400} rows={2} defaultValue={p.summary} className={f} /></div>
      <div><L id="interestRate">Interest rate</L><input id="interestRate" name="interestRate" defaultValue={p.interestRate ?? ""} className={f} placeholder="Example: from 8.35% a year (rates change, check with the lender)" /></div>
      <div><L id="maxAmount">Maximum loan amount</L><input id="maxAmount" name="maxAmount" defaultValue={p.maxAmount ?? ""} className={f} /></div>
      <div><L id="tenure">Tenure</L><input id="tenure" name="tenure" defaultValue={p.tenure ?? ""} className={f} placeholder="Example: up to 30 years" /></div>
      <div><L id="processingFee">Processing fee</L><input id="processingFee" name="processingFee" defaultValue={p.processingFee ?? ""} className={f} /></div>
      <div className="sm:col-span-2"><L id="eligibility">Eligibility</L><textarea id="eligibility" name="eligibility" rows={3} maxLength={1500} defaultValue={p.eligibility ?? ""} className={f} /></div>
      <div><L id="features">Features (one per line)</L><textarea id="features" name="features" rows={4} defaultValue={(p.features ?? []).join("\n")} className={f} /></div>
      <div><L id="requiredDocuments">Documents required (one per line)</L><textarea id="requiredDocuments" name="requiredDocuments" rows={4} defaultValue={(p.requiredDocuments ?? []).join("\n")} className={f} /></div>
      <div><L id="officialUrl">Official page (link)</L><input id="officialUrl" name="officialUrl" type="url" defaultValue={p.officialUrl ?? ""} className={f} placeholder="https://" /></div>
      <div><L id="lastVerifiedAt">Last checked on</L><input id="lastVerifiedAt" name="lastVerifiedAt" type="date" defaultValue={p.lastVerifiedAt ? String(p.lastVerifiedAt).slice(0, 10) : ""} className={f} /></div>
      <label className="flex items-center gap-2.5 text-sm font-medium text-slate-800 sm:col-span-2"><input type="checkbox" name="published" defaultChecked={!!p.published} className="h-4 w-4 rounded border-slate-300 accent-blue-700" />Publish on the Loans page</label>
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700 sm:col-span-2">{err}</p>}
      <div className="sm:col-span-2"><button disabled={busy} className="rounded-xl bg-blue-700 px-6 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Saving..." : id ? "Save changes" : "Add loan information"}</button></div>
    </form>
  );
}
