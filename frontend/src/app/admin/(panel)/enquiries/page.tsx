import { notFound } from "next/navigation";
import { adminEnquiries } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function AdminEnquiries() {
  const rows = await adminEnquiries();
  if (!rows) notFound();
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Property enquiries</h1>
      <p className="mt-1 text-sm text-slate-500">Latest 100 enquiries. These people agreed to be contacted about the property.</p>
      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No enquiries yet.</p>}
        {rows.map((e) => (
          <article key={e._id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500">{new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {e.property?.title ?? "Deleted property"} {e.property?.city ? `(${e.property.city})` : ""}</p>
            <p className="mt-2 font-bold text-slate-900">{e.name} <a href={`mailto:${e.email}`} className="font-normal text-blue-700 hover:underline">&lt;{e.email}&gt;</a>{e.phone && <span className="ml-2 font-normal text-slate-600">{e.phone}</span>}</p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{e.message}</p>
          </article>))}
      </div>
    </div>
  );
}
