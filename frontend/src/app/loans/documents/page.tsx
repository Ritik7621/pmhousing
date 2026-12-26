import Link from "next/link";
import type { Metadata } from "next";
import { Scale } from "lucide-react";
import DocChecklist from "@/components/DocChecklist";
import { LOAN_CRITERIA, LOAN_DOCS } from "@/lib/documentGuides";

export const metadata: Metadata = {
  title: "Home Loan Eligibility Criteria and Documents Required",
  description: "What lenders check for a home loan (age, income, credit score, loan-to-value) and the documents they ask for.",
};

export default function LoanDocumentsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/loans" className="hover:underline">Loans</Link> / <span className="text-slate-700">Eligibility and documents</span></nav>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Home loan: eligibility and documents</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">Banks and housing finance companies check three things: who you are, whether you can repay, and whether the property is legally clear.</p>

      <section className="mt-8" aria-labelledby="criteria">
        <h2 id="criteria" className="text-2xl font-extrabold text-navy-900">Eligibility criteria</h2>
        <div className="mt-4"><DocChecklist groups={LOAN_CRITERIA} label="met" /></div>
      </section>

      <section className="mt-12" aria-labelledby="docs">
        <h2 id="docs" className="text-2xl font-extrabold text-navy-900">Documents required</h2>
        <div className="mt-4"><DocChecklist groups={LOAN_DOCS} /></div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/housing/home-loan-emi-calculator" className="btn-primary">EMI calculator</Link>
        <Link href="/schemes?category=home-loans" className="btn-ghost">Loan subsidy schemes</Link>
        <Link href="/guides/home-loan-eligibility-criteria" className="btn-ghost">Read the guide</Link>
      </div>
      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-slate-500"><Scale size={14} className="mt-0.5 shrink-0" />These are typical ranges based on what major lenders and the RBI publish. Every lender and every loan is different, so confirm the exact criteria and list with your bank. Never pay anyone to guarantee a loan approval. PMHousing is not a lender and does not give loans.</p>
    </div>
  );
}
