"use client";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, XCircle, HelpCircle, ExternalLink, User, Wallet, Home } from "lucide-react";
import { DataBadge } from "@/components/ui/Badge";
import { INCOME_CATEGORIES, OCCUPATIONS } from "@/lib/constants";

type Res = { slug: string; name: string; category: string; status: string; satisfied: string[]; unsatisfied: string[]; unknown: string[]; noRules: boolean; benefits: string[]; requiredDocuments: string[]; officialSourceUrl: string; dataStatus: string };

const field = "h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none transition focus:border-blue-600 focus:ring-4 focus:ring-blue-100";
const STATUS = {
  "Potentially Eligible": { chip: "bg-emerald-50 text-emerald-800", bar: "border-l-emerald-500" },
  "More Information Required": { chip: "bg-amber-100 text-amber-900", bar: "border-l-amber-400" },
  "Likely Not Eligible": { chip: "bg-slate-100 text-slate-700", bar: "border-l-slate-300" },
} as Record<string, { chip: string; bar: string }>;

const L = ({ id, hint, children }: { id: string; hint?: string; children: React.ReactNode }) => (
  <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-slate-800">{children}{hint && <span className="ml-1 font-normal text-slate-500">{hint}</span>}</label>
);
function Group({ Icon, title, sub, children }: { Icon: any; title: string; sub: string; children: React.ReactNode }) {
  return (
    <fieldset className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
      <legend className="sr-only">{title}</legend>
      <div className="mb-5 flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={20} /></span>
        <div><h2 className="font-bold text-navy-900">{title}</h2><p className="text-xs text-slate-500">{sub}</p></div></div>
      <div className="grid gap-4 sm:grid-cols-2">{children}</div>
    </fieldset>
  );
}

export default function EligibilityForm({ states }: { states: { slug: string; name: string }[] }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [results, setResults] = useState<Res[] | null>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setResults(null);
    const body = Object.fromEntries(new FormData(e.currentTarget).entries());
    try {
      const r = await fetch("/api/eligibility", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json();
      if (!r.ok) setErr(j.error ?? "Something went wrong."); else { setResults(j.results); setTimeout(() => document.getElementById("results")?.scrollIntoView({ behavior: "smooth" }), 60); }
    } catch { setErr("Network error. Please try again."); }
    setBusy(false);
  }

  const groups = results ? (["Potentially Eligible", "More Information Required", "Likely Not Eligible"] as const).map((s) => ({ s, items: results.filter((r) => r.status === s) })) : [];

  const card = (r: Res) => (
    <article key={r.slug} className={`rounded-2xl border border-l-4 border-slate-200 bg-white p-5 ${STATUS[r.status].bar}`}>
      <div className="flex flex-wrap items-center gap-2"><span className={`rounded-full px-3 py-1 text-xs font-bold ${STATUS[r.status].chip}`}>{r.status}</span><DataBadge status={r.dataStatus} /></div>
      <h3 className="mt-3 text-lg font-bold text-slate-900"><Link href={`/schemes/${r.slug}`} className="hover:text-blue-700 hover:underline">{r.name}</Link></h3>
      {r.noRules && <p className="mt-1 text-sm text-slate-600">We have no decisive eligibility rules for this scheme, so we cannot say if you qualify. Please read the official eligibility criteria.</p>}
      <ul className="mt-3 space-y-1.5 text-sm">
        {r.satisfied.map((x) => <li key={x} className="flex gap-2 text-emerald-800"><CheckCircle2 size={17} className="mt-0.5 shrink-0" />{x}</li>)}
        {r.unsatisfied.map((x) => <li key={x} className="flex gap-2 text-red-700"><XCircle size={17} className="mt-0.5 shrink-0" />{x}</li>)}
        {r.unknown.map((x) => <li key={x} className="flex gap-2 text-amber-800"><HelpCircle size={17} className="mt-0.5 shrink-0" />Need more information: {x}</li>)}
      </ul>
      {r.status !== "Likely Not Eligible" && (
        <details className="mt-3 rounded-xl bg-slate-50 p-3 text-sm"><summary className="cursor-pointer font-semibold text-blue-700">Documents and benefits</summary>
          <p className="mt-2 font-semibold">Possible benefits</p><ul className="list-disc pl-5 text-slate-600">{r.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className="mt-2 font-semibold">Required documents</p><ul className="list-disc pl-5 text-slate-600">{r.requiredDocuments.map((b) => <li key={b}>{b}</li>)}</ul>
        </details>
      )}
      <a href={r.officialSourceUrl} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">Official application link <ExternalLink size={14} /></a>
    </article>
  );

  return (
    <div>
      <form onSubmit={submit} className="space-y-5">
        <Group Icon={User} title="About you" sub="Basic details">
          <div><L id="age">Age *</L><input id="age" name="age" type="number" inputMode="numeric" min={0} max={120} required className={field} /></div>
          <div><L id="state">State / UT *</L><select id="state" name="state" required className={field} defaultValue=""><option value="" disabled>Select state</option>{states.map((s) => <option key={s.slug} value={s.slug}>{s.name}</option>)}</select></div>
          <div><L id="city" hint="(optional)">City</L><input id="city" name="city" maxLength={80} className={field} /></div>
          <div><L id="occupation">Occupation</L><select id="occupation" name="occupation" className={field}><option value="">Select</option>{OCCUPATIONS.map((o) => <option key={o} value={o} className="capitalize">{o}</option>)}</select></div>
          <div><L id="category">Category</L><select id="category" name="category" className={field}><option value="">Prefer not to say</option>{INCOME_CATEGORIES.map((c) => <option key={c} value={c}>{c.toUpperCase()}</option>)}</select></div>
          <div><L id="gender" hint="(used only if a scheme needs it)">Gender</L><select id="gender" name="gender" className={field}><option value="prefer-not">Prefer not to say</option><option value="female">Female</option><option value="male">Male</option><option value="other">Other</option></select></div>
        </Group>
        <Group Icon={Wallet} title="Income & family" sub="Approximate numbers are fine">
          <div><L id="income">Income in Rs *</L>
            <div className="flex gap-2"><input id="income" name="income" type="number" inputMode="numeric" min={0} required className={field} /><select aria-label="Income period" name="incomePeriod" className={`${field} !w-32`}><option value="monthly">per month</option><option value="annual">per year</option></select></div></div>
          <div><L id="familySize">Family size *</L><input id="familySize" name="familySize" type="number" inputMode="numeric" min={1} max={30} required className={field} /></div>
        </Group>
        <Group Icon={Home} title="Housing" sub="Optional, but helps with housing schemes">
          <div><L id="firstTimeBuyer">First-time home buyer?</L><select id="firstTimeBuyer" name="firstTimeBuyer" className={field}><option value="">Not sure</option><option value="yes">Yes</option><option value="no">No</option></select></div>
          <div><L id="ownsHouse">Do you own a house?</L><select id="ownsHouse" name="ownsHouse" className={field}><option value="">Not sure</option><option value="yes">Yes</option><option value="no">No</option></select></div>
          <div><L id="propertyValue" hint="(optional)">Property value in Rs</L><input id="propertyValue" name="propertyValue" type="number" inputMode="numeric" min={0} className={field} /></div>
          <div><L id="housingRequirement" hint="(optional)">Housing requirement</L><select id="housingRequirement" name="housingRequirement" className={field}><option value="">Select</option><option value="buy">Buy</option><option value="build">Build</option><option value="repair">Repair / improve</option><option value="rent">Rent</option></select></div>
        </Group>
        {err && <p role="alert" className="rounded-xl bg-red-50 p-3 text-sm font-medium text-red-700">{err}</p>}
        <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center">
          <button disabled={busy} className="btn-primary px-8 disabled:opacity-60">{busy ? "Checking..." : "Check Eligibility"}</button>
          <p className="text-xs text-slate-500">We do not store the details you enter here.</p>
        </div>
      </form>

      {results && (
        <section id="results" className="mt-12 scroll-mt-32" aria-live="polite">
          <h2 className="text-2xl font-extrabold text-navy-900">Your results</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {groups.map(({ s, items }) => <span key={s} className={`rounded-full px-3.5 py-1.5 text-sm font-bold ${STATUS[s].chip}`}>{items.length} {s}</span>)}
          </div>
          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">These results are informational only. They are not a government approval or a guarantee of any benefit. Confirm on the official source before applying.</div>
          {results.length === 0 && <p className="mt-6 text-slate-600">No published schemes yet.</p>}
          {groups.filter((g) => g.s !== "Likely Not Eligible" && g.items.length).map(({ s, items }) => (
            <div key={s} className="mt-8"><h3 className="mb-3 font-bold text-slate-900">{s}</h3><div className="space-y-4">{items.map(card)}</div></div>
          ))}
          {groups[2].items.length > 0 && (
            <details className="mt-8 rounded-2xl border border-slate-200 bg-white p-4"><summary className="cursor-pointer font-bold text-slate-800">Likely Not Eligible ({groups[2].items.length})</summary><div className="mt-4 space-y-4">{groups[2].items.map(card)}</div></details>
          )}
        </section>
      )}
    </div>
  );
}
