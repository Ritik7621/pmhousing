import type { Metadata } from "next";
import EligibilityForm from "@/components/forms/EligibilityForm";
import { getStates } from "@/services/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Eligibility Checker", description: "Find government schemes you may qualify for. Informational only." };

export default async function EligibilityPage() {
  const states = await getStates();
  return (
    <>
      <section className="bg-[#f3f7ff]"><div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Find Government Schemes You May Qualify For</h1>
        <p className="mt-3 text-slate-600">It takes about a minute. We compare your answers with the eligibility rules saved for each scheme. Fields marked * are required.</p>
      </div></section>
      <div className="mx-auto max-w-3xl px-4 py-8"><EligibilityForm states={states.map((s) => ({ slug: s.slug, name: s.name }))} /></div>
    </>
  );
}
