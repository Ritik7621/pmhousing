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
        <nav className="mt-3 flex gap-2 md:flex-col" aria-label="Admin">
          <Link href="/admin" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Dashboard</Link>
          <Link href="/admin/schemes" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Schemes</Link>
          <Link href="/admin/properties" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Properties</Link>
          <Link href="/admin/enquiries" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Enquiries</Link>
          <Link href="/admin/messages" className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-blue-50">Messages</Link>
          <LogoutButton />
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}
