import type { Metadata } from "next";
import { EmiCalculator, LoanEligibilityCalculator } from "@/components/Calculators";

export const metadata: Metadata = { title: "Home Loan EMI & Eligibility Calculator", description: "Calculate home loan EMI, total interest and estimated loan eligibility." };

export default function Page() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Home Loan EMI & Eligibility Calculators</h1>
      <p className="mb-8 mt-2 text-slate-600">Adjust the values to see results instantly. These are estimates, not loan offers.</p>
      <div className="grid gap-6 lg:grid-cols-2"><EmiCalculator /><LoanEligibilityCalculator /></div>
    </div>
  );
}
