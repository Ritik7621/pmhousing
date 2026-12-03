import type { Metadata } from "next";
import UpdateCard from "@/components/UpdateCard";
import { EmptyState } from "@/components/ui/States";
import { listUpdates } from "@/services/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Latest Updates", description: "Latest scheme and public service updates with official sources." };

export default async function UpdatesPage() {
  const items = await listUpdates(50);
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Latest Updates</h1>
      <p className="mb-8 mt-2 text-slate-600">Each update links to its official source and shows when we last verified it.</p>
      {items.length === 0 ? <EmptyState title="No updates yet" text="Check back soon." /> : <div className="space-y-4">{items.map((u) => <UpdateCard key={u._id} u={u} />)}</div>}
    </div>
  );
}
