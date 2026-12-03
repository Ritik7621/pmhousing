import Link from "next/link";
import { Pill, DataBadge } from "./ui/Badge";
import { catStyle } from "@/lib/categories";
import { categoryLabel } from "@/lib/constants";
import { fmtDate } from "@/lib/format";

export default function ArticleCard({ a }: { a: any }) {
  const c = catStyle(a.category);
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-lg">
      <div className={`relative h-28 overflow-hidden ${c.bg}`} style={{ backgroundImage: "radial-gradient(rgba(15,23,42,.08) 1px, transparent 1px)", backgroundSize: "14px 14px" }}>
        <span className={`absolute left-5 top-5 grid h-11 w-11 place-items-center rounded-xl bg-white shadow-sm ${c.fg}`}><c.Icon size={22} /></span>
        <c.Icon size={120} className={`absolute -bottom-6 -right-4 opacity-[0.12] ${c.fg}`} />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap items-center gap-2"><Pill>{categoryLabel(a.category)}</Pill><DataBadge status={a.dataStatus} verifiedAt={a.lastVerifiedAt} /></div>
        <h3 className="mt-3 font-bold leading-snug text-slate-900">
          <Link href={`/guides/${a.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-blue-700">{a.title}</Link>
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{a.excerpt}</p>
        <div className="mt-auto flex items-center justify-between pt-4 text-xs text-slate-500">
          <span>{fmtDate(a.publishedAt)}</span><span className="font-semibold text-blue-700">Read more</span>
        </div>
      </div>
    </article>
  );
}
