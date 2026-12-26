import Link from "next/link";
import { notFound } from "next/navigation";
import EligibilityEditor from "@/components/admin/EligibilityEditor";
import { adminScheme } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function EditEligibility({ params }: { params: { id: string } }) {
  const data = await adminScheme(params.id);
  if (!data) notFound();
  const initial = data.rules.map((r) => ({ field: r.field, operator: r.operator, value: Array.isArray(r.value) ? r.value.join(",") : String(r.value), required: r.required, label: r.label, sourceNote: r.sourceNote }));
  return (
    <div>
      <p className="text-sm"><Link href="/admin/eligibility" className="text-blue-700 hover:underline">Eligibility criteria</Link> / {data.scheme.name}</p>
      <h1 className="mb-6 mt-2 text-2xl font-extrabold text-navy-900">Criteria for {data.scheme.name}</h1>
      <EligibilityEditor id={params.id} initial={initial} />
    </div>
  );
}
