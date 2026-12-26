import Link from "next/link";
import { notFound } from "next/navigation";
import LoanRowActions from "@/components/admin/LoanRowActions";
import { fmtDateSafe } from "@/lib/adminFmt";
import { loanTypeLabel } from "@/lib/loanTypes";
import { adminLoans } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function AdminLoans() {
  const rows = await adminLoans();
  if (!rows) notFound();
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold text-navy-900">Loan information</h1><Link href="/admin/loans/new" className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Add loan information</Link></div>
      <p className="mt-1 text-sm text-slate-500">Published entries are shown on the public Loans page.</p>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Loan</th><th className="p-3">Provider</th><th className="p-3">Type</th><th className="p-3">Status</th><th className="p-3">Checked</th><th className="p-3">Manage</th></tr></thead>
          <tbody>{rows.map((l) => (
            <tr key={l._id} className="border-t border-slate-100">
              <td className="p-3 font-medium">{l.name}</td><td className="p-3">{l.provider}</td><td className="p-3 text-xs">{loanTypeLabel(l.loanType)}</td>
              <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${l.published ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-600"}`}>{l.published ? "published" : "draft"}</span></td>
              <td className="p-3 whitespace-nowrap text-xs">{l.lastVerifiedAt ? fmtDateSafe(l.lastVerifiedAt) : "Not set"}</td>
              <td className="p-3"><LoanRowActions id={l._id} name={l.name} published={!!l.published} /></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">No loan information yet. Click &quot;Add loan information&quot;.</td></tr>}</tbody></table>
      </div>
    </div>
  );
}
