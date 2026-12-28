import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { DataBadge, Pill } from "./ui/Badge";
import { catStyle } from "@/lib/categories";
import { fmtDate } from "@/lib/format";
import SchemeImage from "./SchemeImage";

export default function SchemeCard({ s }: { s: any }) {
  const c = catStyle(s.category?.slug);
  return (
    <article className="group relative flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-lg">
      <SchemeImage slug={s.slug} src={s.imageUrl} className="-mx-5 -mt-5 mb-4 aspect-[16/9] w-[calc(100%+2.5rem)] max-w-none rounded-t-2xl" />
      <div className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2.5">
          <span className={`grid h-10 w-10 place-items-center rounded-xl ${c.bg} ${c.fg}`}><c.Icon size={20} /></span>
          <span className="text-sm font-semibold text-slate-600">{s.category?.name}</span>
        </span>
        <Pill tone={s.level === "central" ? "slate" : "green"}>{s.level === "central" ? "Central" : "State"}</Pill>
      </div>
      <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">
        <Link href={`/schemes/${s.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-blue-700">{s.name}</Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{s.shortDescription}</p>
      {(s.benefits?.[0] || s.eligibilityOverview) && (
        <dl className="mt-4 space-y-1.5 rounded-xl bg-slate-50 p-3 text-sm">
          {s.benefits?.[0] && <div><dt className="inline font-semibold text-slate-800">Benefit: </dt><dd className="inline text-slate-600">{s.benefits[0]}</dd></div>}
          {s.eligibilityOverview && <div><dt className="inline font-semibold text-slate-800">Who: </dt><dd className="inline text-slate-600">{s.eligibilityOverview}</dd></div>}
        </dl>
      )}
      <div className="mt-auto flex items-center justify-between gap-2 pt-5">
        <div className="flex flex-col gap-1.5"><DataBadge status={s.dataStatus} verifiedAt={s.lastVerifiedAt} /><span className="text-xs text-slate-500">Updated {fmtDate(s.updatedAt)}</span></div>
        <span className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700">View Details <ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></span>
      </div>
    </article>
  );
}
