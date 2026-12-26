import Link from "next/link";
import { notFound } from "next/navigation";
import { adminDashboard } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function Dashboard() {
  const d = await adminDashboard();
  if (!d) notFound();
  const cards: [string, number, string][] = [
    ["Users", d.users, "/admin/users"], ["Properties", d.properties, "/admin/properties"], ["Properties waiting for approval", d.pendingProps, "/admin/properties?status=pending"], ["New property enquiries", d.newEnquiries, "/admin/enquiries"],
    ["New contact messages", d.newMsgs, "/admin/messages"], ["Schemes", d.schemes, "/admin/schemes"], ["Published schemes", d.published, "/admin/schemes?status=published"], ["Eligibility rules", d.rules, "/admin/eligibility"],
    ["Loan information entries", d.loans, "/admin/loans"], ["Need re-verification (180+ days)", d.stale, "/admin/schemes"], ["Guides & articles", d.articles, "/admin"], ["Newsletter subscribers", d.subs, "/admin"],
  ];
  return (
    <div>
      <h1 className="text-2xl font-extrabold text-navy-900">Dashboard</h1>
      {d.oldSample > 0 && <p role="alert" className="mt-4 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">Old sample data is still in your database ({d.oldSample} sample schemes). Run <code className="rounded bg-white px-1.5 py-0.5 font-mono">npm run seed</code> once (from the project root) to replace it with the verified schemes and guides.</p>}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map(([l, v, href]) => <Link key={l} href={href} className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition hover:border-blue-300 hover:shadow-md"><p className="text-sm text-slate-500">{l}</p><p className="mt-1 text-3xl font-extrabold text-blue-700">{v}</p></Link>)}
      </div>
    </div>
  );
}
