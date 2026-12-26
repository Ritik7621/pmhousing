import { ExternalLink } from "lucide-react";
import { fmtDate } from "@/lib/format";
import { loanTypeLabel } from "@/lib/loanTypes";

const Row = ({ label, value }: { label: string; value?: string }) => value ? <div><dt className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</dt><dd className="mt-0.5 text-sm text-slate-800">{value}</dd></div> : null;

export default function LoanCard({ l }: { l: any }) {
  return (
    <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6">
      <div className="flex flex-wrap items-center gap-2 text-xs"><span className="rounded-full bg-emerald-50 px-2.5 py-1 font-semibold text-emerald-800">{loanTypeLabel(l.loanType)}</span><span className="text-slate-500">{l.provider}</span></div>
      <h3 className="mt-3 text-lg font-bold text-navy-900">{l.name}</h3>
      <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{l.summary}</p>
      <dl className="mt-4 grid gap-3 sm:grid-cols-2">
        <Row label="Interest rate" value={l.interestRate} /><Row label="Maximum amount" value={l.maxAmount} />
        <Row label="Tenure" value={l.tenure} /><Row label="Processing fee" value={l.processingFee} />
      </dl>
      {(l.eligibility || l.features?.length > 0 || l.requiredDocuments?.length > 0) && (
        <details className="mt-4 rounded-xl bg-slate-50 p-4 text-sm">
          <summary className="cursor-pointer font-semibold text-blue-700">Eligibility, features and documents</summary>
          {l.eligibility && <p className="mt-3 whitespace-pre-line leading-relaxed text-slate-700"><strong>Eligibility: </strong>{l.eligibility}</p>}
          {l.features?.length > 0 && <div className="mt-3"><p className="font-semibold text-slate-800">Features</p><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">{l.features.map((x: string) => <li key={x}>{x}</li>)}</ul></div>}
          {l.requiredDocuments?.length > 0 && <div className="mt-3"><p className="font-semibold text-slate-800">Documents required</p><ul className="mt-1 list-disc space-y-1 pl-5 text-slate-700">{l.requiredDocuments.map((x: string) => <li key={x}>{x}</li>)}</ul></div>}
        </details>
      )}
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
        {l.officialUrl ? <a href={l.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-700 hover:underline">Official page <ExternalLink size={14} /></a> : <span />}
        {l.lastVerifiedAt && <span className="text-xs text-slate-500">Checked {fmtDate(l.lastVerifiedAt)}</span>}
      </div>
    </article>
  );
}
