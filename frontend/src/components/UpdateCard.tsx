import { ExternalLink } from "lucide-react";
import { Pill, DataBadge } from "./ui/Badge";
import { categoryLabel } from "@/lib/constants";
import { fmtDate } from "@/lib/format";

export default function UpdateCard({ u }: { u: any }) {
  const d = u.publishedAt ? new Date(u.publishedAt) : null;
  return (
    <article className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
      <div className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-blue-50 text-center text-blue-800" aria-hidden="true">
        {d && <div><p className="text-lg font-extrabold leading-none">{d.getDate()}</p><p className="mt-0.5 text-xs font-semibold">{d.toLocaleString("en-IN", { month: "short" })}</p></div>}
      </div>
      <div className="min-w-0">
        <div className="flex flex-wrap items-center gap-2"><Pill tone="green">{categoryLabel(u.category)}</Pill><DataBadge status={u.dataStatus} verifiedAt={u.lastVerifiedAt} /></div>
        <h3 className="mt-2 font-bold leading-snug text-slate-900">{u.title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-slate-600">{u.summary}</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>Published {fmtDate(u.publishedAt)}</span><span>Last verified {fmtDate(u.lastVerifiedAt)}</span>
          <a href={u.sourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">Official source <ExternalLink size={13} /></a>
        </div>
      </div>
    </article>
  );
}
