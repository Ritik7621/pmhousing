import { notFound } from "next/navigation";
import PropertyForm from "@/components/admin/PropertyForm";
import { adminProperty } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function EditProperty({ params }: { params: { id: string } }) {
  const p = await adminProperty(params.id);
  if (!p) notFound();
  return (<div><h1 className="mb-6 text-2xl font-extrabold text-navy-900">Edit property</h1><PropertyForm id={params.id} initial={p} /></div>);
}
