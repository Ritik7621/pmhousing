import { notFound } from "next/navigation";
import SchemeForm, { type SchemeFormData } from "@/components/admin/SchemeForm";
import { getCategories, getStates } from "@/services/data";
import { adminScheme } from "@/services/admin";

export const dynamic = "force-dynamic";

export default async function EditScheme({ params }: { params: { id: string } }) {
  const data = await adminScheme(params.id); // null when the id is invalid or not found
  if (!data) notFound();
  const { scheme: s, rules } = data;
  const [categories, states] = await Promise.all([getCategories(), getStates()]);
  const initial: SchemeFormData = {
    name: s.name, slug: s.slug, shortDescription: s.shortDescription, category: s.category, level: s.level, states: s.states ?? [],
    purpose: s.purpose ?? "", benefits: (s.benefits ?? []).join("\n"), eligibilityOverview: s.eligibilityOverview ?? "", incomeRequirements: s.incomeRequirements ?? "",
    restrictions: s.restrictions ?? "", requiredDocuments: (s.requiredDocuments ?? []).join("\n"), howToApply: (s.howToApply ?? []).join("\n"),
    applicationStatus: s.applicationStatus ?? "unknown", applicationDates: s.applicationDates ?? "", officialSourceUrl: s.officialSourceUrl, imageUrl: s.imageUrl ?? "", dataStatus: s.dataStatus,
    lastVerifiedAt: s.lastVerifiedAt ? String(s.lastVerifiedAt).slice(0, 10) : "", published: !!s.published, faqs: s.faqs ?? [],
    rules: rules.map((r) => ({ field: r.field, operator: r.operator, value: Array.isArray(r.value) ? r.value.join(",") : String(r.value), required: r.required, label: r.label, sourceNote: r.sourceNote })),
  };
  return (<div><h1 className="mb-6 text-2xl font-extrabold text-navy-900">Edit scheme</h1><SchemeForm id={params.id} initial={initial} categories={categories} states={states} /></div>);
}
