import Link from "next/link";
import { notFound } from "next/navigation";
import { getSession } from "@/lib/auth";
import LogoutButton from "@/components/admin/LogoutButton";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const s = await getSession();
  if (!s || !s.isAdmin) notFound();
  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 md:flex-row">
      <aside className="md:w-56 md:shrink-0">
        <p className="text-xs text-slate-500">Signed in as {s.email}</p>
        <nav className="mt-3 flex gap-2 overflow-x-auto md:flex-col md:overflow-visible" aria-label="Admin">
          <Link href="/admin" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Dashboard</Link>
          <Link href="/admin/users" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Users</Link>
          <Link href="/admin/properties" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Properties</Link>
          <Link href="/admin/schemes" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Schemes</Link>
          <Link href="/admin/loans" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Loan information</Link>
          <Link href="/admin/eligibility" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Eligibility criteria</Link>
          <Link href="/admin/enquiries" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">User enquiries</Link>
          <Link href="/admin/messages" className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Messages</Link>
          <LogoutButton />
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
