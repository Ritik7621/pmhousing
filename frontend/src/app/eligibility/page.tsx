import type { Metadata } from "next";
import Link from "next/link";
import EligibilityForm from "@/components/forms/EligibilityForm";

export const metadata: Metadata = { title: "Eligibility Checker", description: "Find the Maharashtra housing and home loan schemes you may qualify for. Informational only." };

export default function EligibilityPage() {
  return (
    <>
      <section className="bg-[#f3f7ff]"><div className="mx-auto max-w-3xl px-4 py-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Find Housing & Home Loan Schemes You May Qualify For</h1>
        <p className="mt-3 text-slate-600">It takes about a minute. We compare your answers with the eligibility rules saved for each Maharashtra housing and home loan scheme. Fields marked * are required.</p>
        <p className="mt-3 text-sm text-slate-600">Want the rules for buying, selling, renting or taking a home loan? See <Link href="/housing/documents" className="font-semibold text-blue-700 underline">Buy, Sell or Rent</Link> and <Link href="/loans/documents" className="font-semibold text-blue-700 underline">Home Loan</Link> eligibility.</p>
      </div></section>
      <div className="mx-auto max-w-3xl px-4 py-8"><EligibilityForm /></div>
    </>
  );
}
