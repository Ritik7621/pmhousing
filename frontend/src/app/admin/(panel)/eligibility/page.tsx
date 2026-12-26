import Link from "next/link";
import { notFound } from "next/navigation";
import { adminEligibility } from "@/services/admin";

export const dynamic = "force-dynamic";

const show = (v: unknown) => (Array.isArray(v) ? v.join(", ") : String(v));

export default async function AdminEligibility() {
  const rows = await adminEligibility();
  if (!rows) notFound();
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Eligibility criteria</h1>
      <p className="mt-1 text-sm text-slate-500">The rules the Eligibility Checker uses for each scheme. Edit the criteria of a scheme here, or add a new scheme under Schemes.</p>
      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No schemes yet.</p>}
        {rows.map((s) => (
          <article key={s._id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-slate-900">{s.name}</h2>
                <p className="text-xs capitalize text-slate-500">{s.level}{s.category?.name ? ` · ${s.category.name}` : ""} · {s.published ? "published" : "draft"} · {s.rules.length} {s.rules.length === 1 ? "rule" : "rules"}</p>
              </div>
              <Link href={`/admin/eligibility/${s._id}`} className="rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-blue-800">Edit criteria</Link>
            </div>
            {s.rules.length > 0 ? (
              <ul className="mt-3 space-y-1 text-sm text-slate-700">
                {s.rules.map((r: any) => <li key={r._id}><span className="font-mono text-xs text-slate-500">{r.field} {r.operator} {show(r.value)}</span> · {r.label}{r.required ? "" : " (not required)"}</li>)}
              </ul>
            ) : <p className="mt-3 text-sm text-slate-500">No rules yet. The checker will show &quot;More Information Required&quot; for this scheme.</p>}
          </article>))}
      </div>
    </div>
  );
}
