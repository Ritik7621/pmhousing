"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

type Rule = { field: string; operator: string; value: string; required: boolean; label: string; sourceNote?: string };
export type SchemeFormData = {
  name: string; slug: string; shortDescription: string; category: string; level: string; states: string[];
  purpose: string; benefits: string; eligibilityOverview: string; incomeRequirements: string; restrictions: string;
  requiredDocuments: string; howToApply: string; applicationStatus: string; applicationDates: string;
  officialSourceUrl: string; dataStatus: string; lastVerifiedAt: string; published: boolean;
  faqs: { question: string; answer: string }[]; rules: Rule[];
};
export const emptyScheme: SchemeFormData = {
  name: "", slug: "", shortDescription: "", category: "", level: "central", states: [], purpose: "", benefits: "", eligibilityOverview: "",
  incomeRequirements: "", restrictions: "", requiredDocuments: "", howToApply: "", applicationStatus: "unknown", applicationDates: "",
  officialSourceUrl: "", dataStatus: "demo", lastVerifiedAt: "", published: false, faqs: [], rules: [],
};
const FIELDS = ["age", "annualIncome", "familySize", "category", "occupation", "gender", "firstTimeBuyer", "ownsHouse", "propertyValue", "housingRequirement"];
const OPS = ["eq", "neq", "lt", "lte", "gt", "gte", "between", "in", "notIn"];
const inp = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm";
const lines = (s: string) => s.split("\n").map((x) => x.trim()).filter(Boolean);

export default function SchemeForm({ initial, id, categories, states }: { initial: SchemeFormData; id?: string; categories: { _id: string; name: string }[]; states: { _id: string; name: string }[] }) {
  const [f, setF] = useState<SchemeFormData>(initial);
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  const router = useRouter();
  const set = (k: keyof SchemeFormData, v: any) => setF((p) => ({ ...p, [k]: v }));
  const setRule = (i: number, k: keyof Rule, v: any) => set("rules", f.rules.map((r, j) => (j === i ? { ...r, [k]: v } : r)));

  async function save(e: React.FormEvent) {
    e.preventDefault(); setBusy(true); setErr("");
    const body = { ...f, benefits: lines(f.benefits), requiredDocuments: lines(f.requiredDocuments), howToApply: lines(f.howToApply), lastVerifiedAt: f.lastVerifiedAt || null,
      faqs: f.faqs.filter((q) => q.question && q.answer) };
    const r = await fetch(id ? `/api/admin/schemes/${id}` : "/api/admin/schemes", { method: id ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
    const j = await r.json().catch(() => ({}));
    if (r.ok) { router.push("/admin/schemes"); router.refresh(); } else { setErr(j.error ?? "Could not save."); setBusy(false); window.scrollTo({ top: 0, behavior: "smooth" }); }
  }
  const L = ({ t, children }: { t: string; children: React.ReactNode }) => <label className="block text-sm font-medium text-slate-700">{t}<div className="mt-1">{children}</div></label>;

  return (
    <form onSubmit={save} className="space-y-5">
      {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm text-red-700">{err}</p>}
      <div className="grid gap-4 sm:grid-cols-2">
        <L t="Name *"><input required className={inp} value={f.name} onChange={(e) => set("name", e.target.value)} /></L>
        <L t="URL slug * (e.g. pm-awas-yojana)"><input required className={inp} value={f.slug} onChange={(e) => set("slug", e.target.value.toLowerCase())} /></L>
        <L t="Category *"><select required className={inp} value={f.category} onChange={(e) => set("category", e.target.value)}><option value="">Select</option>{categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}</select></L>
        <L t="Level *"><select className={inp} value={f.level} onChange={(e) => set("level", e.target.value)}><option value="central">Central</option><option value="state">State</option></select></L>
        <div className="sm:col-span-2"><L t="States (leave empty for all India; hold Ctrl/Cmd to select many)"><select multiple className={inp + " h-32"} value={f.states} onChange={(e) => set("states", Array.from(e.target.selectedOptions).map((o) => o.value))}>{states.map((s) => <option key={s._id} value={s._id}>{s.name}</option>)}</select></L></div>
      </div>
      <L t="Short description * (max 300 characters)"><textarea required maxLength={300} rows={2} className={inp} value={f.shortDescription} onChange={(e) => set("shortDescription", e.target.value)} /></L>
      <L t="Purpose"><textarea rows={3} className={inp} value={f.purpose} onChange={(e) => set("purpose", e.target.value)} /></L>
      <div className="grid gap-4 sm:grid-cols-2">
        <L t="Benefits (one per line)"><textarea rows={4} className={inp} value={f.benefits} onChange={(e) => set("benefits", e.target.value)} /></L>
        <L t="Required documents (one per line)"><textarea rows={4} className={inp} value={f.requiredDocuments} onChange={(e) => set("requiredDocuments", e.target.value)} /></L>
        <L t="How to apply (one step per line)"><textarea rows={4} className={inp} value={f.howToApply} onChange={(e) => set("howToApply", e.target.value)} /></L>
        <L t="Eligibility overview"><textarea rows={4} className={inp} value={f.eligibilityOverview} onChange={(e) => set("eligibilityOverview", e.target.value)} /></L>
        <L t="Income requirements"><textarea rows={2} className={inp} value={f.incomeRequirements} onChange={(e) => set("incomeRequirements", e.target.value)} /></L>
        <L t="State / category restrictions"><textarea rows={2} className={inp} value={f.restrictions} onChange={(e) => set("restrictions", e.target.value)} /></L>
        <L t="Application status"><select className={inp} value={f.applicationStatus} onChange={(e) => set("applicationStatus", e.target.value)}>{["unknown", "open", "closed", "ongoing"].map((x) => <option key={x}>{x}</option>)}</select></L>
        <L t="Application dates"><input className={inp} value={f.applicationDates} onChange={(e) => set("applicationDates", e.target.value)} /></L>
      </div>

      <fieldset className="rounded-2xl border border-slate-200 p-4">
        <legend className="px-2 text-sm font-bold text-navy-900">Eligibility rules (used by the Eligibility Checker)</legend>
        <p className="mb-3 text-xs text-slate-500">Value examples: 18 · 600000 · 18,35 (for between) · farmer,student (for in) · true/false. Enter only rules confirmed on the official source.</p>
        {f.rules.map((r, i) => (
          <div key={i} className="mb-3 grid gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-6">
            <select aria-label="Field" className={inp} value={r.field} onChange={(e) => setRule(i, "field", e.target.value)}>{FIELDS.map((x) => <option key={x}>{x}</option>)}</select>
            <select aria-label="Operator" className={inp} value={r.operator} onChange={(e) => setRule(i, "operator", e.target.value)}>{OPS.map((x) => <option key={x}>{x}</option>)}</select>
            <input aria-label="Value" required placeholder="value" className={inp} value={r.value} onChange={(e) => setRule(i, "value", e.target.value)} />
            <input aria-label="Label shown to user" required placeholder="Label shown to user" className={inp + " sm:col-span-2"} value={r.label} onChange={(e) => setRule(i, "label", e.target.value)} />
            <div className="flex items-center justify-between gap-2"><label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={r.required} onChange={(e) => setRule(i, "required", e.target.checked)} />required</label><button type="button" onClick={() => set("rules", f.rules.filter((_, j) => j !== i))} className="text-xs text-red-700">Remove</button></div>
            <input aria-label="Source note" placeholder="Where was this verified? (source note)" className={inp + " sm:col-span-6"} value={r.sourceNote ?? ""} onChange={(e) => setRule(i, "sourceNote", e.target.value)} />
          </div>
        ))}
        <button type="button" onClick={() => set("rules", [...f.rules, { field: "age", operator: "gte", value: "", required: true, label: "" }])} className="rounded-lg border px-3 py-1.5 text-sm font-medium">Add rule</button>
      </fieldset>

      <fieldset className="rounded-2xl border border-slate-200 p-4">
        <legend className="px-2 text-sm font-bold text-navy-900">FAQs</legend>
        {f.faqs.map((q, i) => (
          <div key={i} className="mb-3 grid gap-2">
            <input aria-label="Question" placeholder="Question" className={inp} value={q.question} onChange={(e) => set("faqs", f.faqs.map((x, j) => (j === i ? { ...x, question: e.target.value } : x)))} />
            <textarea aria-label="Answer" placeholder="Answer" rows={2} className={inp} value={q.answer} onChange={(e) => set("faqs", f.faqs.map((x, j) => (j === i ? { ...x, answer: e.target.value } : x)))} />
            <button type="button" onClick={() => set("faqs", f.faqs.filter((_, j) => j !== i))} className="w-fit text-xs text-red-700">Remove FAQ</button>
          </div>))}
        <button type="button" onClick={() => set("faqs", [...f.faqs, { question: "", answer: "" }])} className="rounded-lg border px-3 py-1.5 text-sm font-medium">Add FAQ</button>
      </fieldset>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-3"><L t="Official source URL *"><input required type="url" className={inp} value={f.officialSourceUrl} onChange={(e) => set("officialSourceUrl", e.target.value)} /></L></div>
        <L t="Data status"><select className={inp} value={f.dataStatus} onChange={(e) => set("dataStatus", e.target.value)}><option value="demo">Demo (not verified)</option><option value="verified">Verified from official source</option></select></L>
        <L t="Last verified on"><input type="date" className={inp} value={f.lastVerifiedAt} onChange={(e) => set("lastVerifiedAt", e.target.value)} /></L>
        <label className="flex items-center gap-2 self-end pb-2 text-sm font-medium"><input type="checkbox" checked={f.published} onChange={(e) => set("published", e.target.checked)} />Published (visible on website)</label>
      </div>
      <button disabled={busy} className="rounded-xl bg-blue-700 px-6 py-2.5 font-semibold text-white hover:bg-blue-800 disabled:opacity-60">{busy ? "Saving..." : id ? "Save changes" : "Create scheme"}</button>
    </form>
  );
}
