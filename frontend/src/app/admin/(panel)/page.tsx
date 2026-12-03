import { notFound } from "next/navigation";
import { adminDashboard } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const d = await adminDashboard();
  if (!d) notFound();
  const cards = [["Schemes", d.schemes], ["Published schemes", d.published], ["Demo (unverified) schemes", d.demo], ["Need re-verification (180+ days)", d.stale], ["Eligibility rules", d.rules], ["Guides & articles", d.articles], ["Updates", d.updates], ["Newsletter subscribers", d.subs], ["New contact messages", d.newMsgs], ["Properties waiting for approval", d.pendingProps]];
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Dashboard</h1>
      {d.oldSample > 0 && <p role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Old sample data is still in your database ({d.oldSample} sample schemes). Run <code className="rounded bg-white px-1.5 py-0.5 font-mono">npm run seed</code> once (from the project root) to replace it with the verified schemes and guides.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([l, v]) => <div key={String(l)} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"><p className="text-sm text-slate-500">{l}</p><p className="mt-1 text-3xl font-extrabold text-blue-700">{String(v)}</p></div>)}
      </div>
    </div>
  );
}
