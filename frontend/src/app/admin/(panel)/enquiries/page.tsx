import { notFound } from "next/navigation";
import EnquiryActions from "@/components/admin/EnquiryActions";
import { adminEnquiries } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function AdminEnquiries() {
  const rows = await adminEnquiries();
  if (!rows) notFound();
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">User enquiries</h1>
      <p className="mt-1 text-sm text-slate-500">Property enquiries sent by visitors (latest 100). They agreed to be contacted about the property. For messages from the Contact page, see Messages.</p>
      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No enquiries yet.</p>}
        {rows.map((e) => (
          <article key={e._id} className="rounded-2xl border border-slate-200 bg-white p-5">
            <p className="text-xs text-slate-500"><span className={`mr-2 rounded-full px-2 py-0.5 font-semibold capitalize ${e.status === "new" ? "bg-amber-50 text-amber-800" : e.status === "closed" ? "bg-slate-100 text-slate-600" : "bg-emerald-50 text-emerald-800"}`}>{e.status === "read" ? "contacted" : e.status ?? "new"}</span>{new Date(e.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })} · {e.property?.title ?? "Deleted property"} {e.property?.city ? `(${e.property.city})` : ""}</p>
            <p className="mt-2 font-bold text-slate-900">{e.name} <a href={`mailto:${e.email}`} className="font-normal text-blue-700 hover:underline">&lt;{e.email}&gt;</a>{e.phone && <span className="ml-2 font-normal text-slate-600">{e.phone}</span>}</p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{e.message}</p>
            <EnquiryActions id={e._id} status={e.status ?? "new"} email={e.email} name={e.name} />
          </article>))}
      </div>
    </div>
  );
}
