import Link from "next/link";
import { notFound } from "next/navigation";
import { fmtDateSafe } from "@/lib/adminFmt";
import SchemeRowActions from "@/components/admin/SchemeRowActions";
import { adminSchemes } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function AdminSchemes({ searchParams }: { searchParams: { q?: string; status?: string; page?: string } }) {
  const data = await adminSchemes({ q: searchParams.q, status: searchParams.status, page: Number(searchParams.page) || 1 });
  if (!data) notFound();
  const { rows, page, pages } = data;
  const link = (p: number) => `/admin/schemes?${new URLSearchParams({ ...(searchParams.q ? { q: searchParams.q } : {}), ...(searchParams.status ? { status: searchParams.status } : {}), page: String(p) })}`;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold text-navy-900">Schemes</h1><Link href="/admin/schemes/new" className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Add scheme</Link></div>
      <form className="mt-4 flex flex-wrap gap-2"><input name="q" defaultValue={searchParams.q} placeholder="Search by name" aria-label="Search" className="rounded-xl border border-slate-300 px-3 py-2 text-sm" />
        <select name="status" defaultValue={searchParams.status ?? ""} aria-label="Status" className="rounded-xl border border-slate-300 px-3 py-2 text-sm"><option value="">All</option><option value="published">Published</option><option value="draft">Draft</option><option value="demo">Demo data</option></select>
        <button className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium">Filter</button></form>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Name</th><th className="p-3">Category</th><th className="p-3">Status</th><th className="p-3">Data</th><th className="p-3">Last verified</th><th className="p-3">Actions</th></tr></thead>
          <tbody>{rows.map((s) => (
            <tr key={s._id} className="border-t border-slate-100">
              <td className="p-3 font-medium">{s.name}</td><td className="p-3">{s.category?.name}</td>
              <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.published ? "bg-emerald-50 text-emerald-800" : "bg-slate-100 text-slate-700"}`}>{s.published ? "Published" : "Draft"}</span></td>
              <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${s.dataStatus === "verified" ? "bg-emerald-50 text-emerald-800" : "bg-amber-100 text-amber-900"}`}>{s.dataStatus}</span></td>
              <td className="p-3">{fmtDateSafe(s.lastVerifiedAt)}</td>
              <td className="p-3"><SchemeRowActions id={s._id} name={s.name} published={s.published} /></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={6} className="p-6 text-center text-slate-500">No schemes found.</td></tr>}
          </tbody></table>
      </div>
      {pages > 1 && <div className="mt-4 flex items-center gap-3 text-sm">{page > 1 && <Link href={link(page - 1)} className="rounded-lg border px-3 py-1.5">Previous</Link>}<span>Page {page} of {pages}</span>{page < pages && <Link href={link(page + 1)} className="rounded-lg border px-3 py-1.5">Next</Link>}</div>}
    </div>
  );
}
