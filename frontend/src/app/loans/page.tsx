import Link from "next/link";
import type { Metadata } from "next";
import { EmiCalculator } from "@/components/Calculators";
import { Notice } from "@/components/ui/States";
export const metadata: Metadata = { title: "Loans & Financial Tools", description: "Home loan basics and calculators." };

export default function LoansPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Loans & Financial Tools</h1>
      <p className="mb-6 mt-2 text-slate-600">Start with the EMI calculator. See the <Link className="text-blue-700 underline" href="/housing/home-loan-emi-calculator">full calculators page</Link> for loan eligibility too.</p>
      <EmiCalculator />
      <div className="mt-8"><Notice>The bank directory, interest-rate comparison and loan enquiry form are planned for Phase 3. We will ask for your consent before sharing any details with a lender.</Notice></div>
    </div>
  );
}
