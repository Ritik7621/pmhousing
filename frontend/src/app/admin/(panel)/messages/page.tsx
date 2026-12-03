import { notFound } from "next/navigation";
import MessageActions from "@/components/admin/MessageActions";
import { adminMessages } from "@/services/admin";

export const dynamic = "force-dynamic";

const topic: Record<string, string> = { general: "General", correction: "Correction", partnership: "Partnership", other: "Other" };

export default async function AdminMessages() {
  const rows = await adminMessages();
  if (!rows) notFound();
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Contact messages</h1>
      <p className="mt-1 text-sm text-slate-500">Latest 100 messages from the Contact page.</p>
      <div className="mt-6 space-y-4">
        {rows.length === 0 && <p className="rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">No messages yet.</p>}
        {rows.map((m) => (
          <article key={m._id} className={`rounded-2xl border bg-white p-5 ${m.status === "new" ? "border-blue-300" : "border-slate-200"}`}>
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className={`rounded-full px-2.5 py-1 font-bold ${m.status === "new" ? "bg-blue-50 text-blue-800" : "bg-slate-100 text-slate-600"}`}>{m.status === "new" ? "New" : "Read"}</span>
              <span className="rounded-full bg-slate-100 px-2.5 py-1 font-semibold text-slate-700">{topic[m.topic] ?? m.topic}</span>
              <span className="text-slate-500">{new Date(m.createdAt).toLocaleString("en-IN", { dateStyle: "medium", timeStyle: "short" })}</span>
            </div>
            <p className="mt-3 font-bold text-slate-900">{m.name} <a href={`mailto:${m.email}`} className="font-normal text-blue-700 hover:underline">&lt;{m.email}&gt;</a></p>
            <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">{m.message}</p>
            <MessageActions id={m._id} status={m.status} email={m.email} />
          </article>
        ))}
      </div>
    </div>
  );
}
