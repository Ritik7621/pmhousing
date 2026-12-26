import Link from "next/link";
import { notFound } from "next/navigation";
import { priceLabel } from "@/lib/format";
import { sellDocLabel } from "@/lib/sellDocs";
import PropertyActions from "@/components/admin/PropertyActions";
import { adminProperties } from "@/services/admin";

export const dynamic = "force-dynamic";

const tone: Record<string, string> = { pending: "bg-amber-100 text-amber-900", approved: "bg-emerald-50 text-emerald-800", rejected: "bg-red-50 text-red-700" };

export default async function AdminProperties({ searchParams }: { searchParams: { status?: string } }) {
  const st = ["pending", "approved", "rejected"].includes(searchParams.status ?? "") ? searchParams.status : undefined;
  const rows = await adminProperties(st);
  if (!rows) notFound();
  const chip = (on: boolean) => `rounded-full border px-4 py-1.5 text-sm font-semibold ${on ? "border-blue-700 bg-blue-700 text-white" : "border-slate-200 bg-white"}`;
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-2xl font-extrabold text-navy-900">Properties</h1><Link href="/admin/properties/new" className="rounded-xl bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">Add property</Link></div>
      <div className="mt-4 flex flex-wrap gap-2"><Link href="/admin/properties" className={chip(!st)}>All</Link>{["pending", "approved", "rejected"].map((s) => <Link key={s} href={`/admin/properties?status=${s}`} className={`${chip(st === s)} capitalize`}>{s}</Link>)}</div>
      <div className="mt-4 overflow-x-auto rounded-2xl border border-slate-100 bg-white shadow-sm">
        <table className="w-full text-left text-sm"><thead className="bg-slate-50 text-slate-600"><tr><th className="p-3">Title</th><th className="p-3">City</th><th className="p-3">Price</th><th className="p-3">Status</th><th className="p-3">Source</th><th className="p-3">Papers declared</th><th className="p-3">Actions</th></tr></thead>
          <tbody>{rows.map((p) => (
            <tr key={p._id} className="border-t border-slate-100">
              <td className="p-3 font-medium">{p.title}</td><td className="p-3">{p.city}</td><td className="p-3 whitespace-nowrap">{priceLabel(p.price, p.purpose)}</td>
              <td className="p-3"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize ${tone[p.status]}`}>{p.status}</span></td>
              <td className="p-3 text-xs capitalize">{p.dataStatus === "demo" ? "demo" : p.ownerType}</td>
              <td className="max-w-[16rem] p-3 text-xs text-slate-600">{p.documents?.length ? p.documents.map(sellDocLabel).join(", ") : "None"}</td>
              <td className="p-3"><PropertyActions id={p._id} title={p.title} status={p.status} /></td>
            </tr>))}
            {rows.length === 0 && <tr><td colSpan={7} className="p-6 text-center text-slate-500">No properties found.</td></tr>}</tbody></table>
      </div>
    </div>
  );
}
