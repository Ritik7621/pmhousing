import Link from "next/link";
import type { Metadata } from "next";
import { EmiCalculator } from "@/components/Calculators";
import LoanCard from "@/components/LoanCard";
import { getLoans } from "@/services/loans";

export const metadata: Metadata = { title: "Home Loans & EMI Calculator", description: "Home loan eligibility, documents, the PMAY-U 2.0 interest subsidy and an EMI calculator." };

export default async function LoansPage() {
  const loans = await getLoans();
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Home Loans & EMI Calculator</h1>
      <p className="mb-6 mt-2 text-slate-600">Start with the EMI calculator. See the <Link className="text-blue-700 underline" href="/housing/home-loan-emi-calculator">full calculators page</Link> for loan eligibility too.</p>
      <EmiCalculator />
      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Link href="/loans/documents" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md"><h2 className="font-bold text-navy-900">Eligibility and documents</h2><p className="mt-1 text-sm text-slate-600">What lenders check, and the papers to keep ready.</p></Link>
        <Link href="/schemes?category=home-loans" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md"><h2 className="font-bold text-navy-900">Loan subsidies</h2><p className="mt-1 text-sm text-slate-600">The PMAY-U 2.0 interest subsidy and who can get it.</p></Link>
        <Link href="/guides/home-loan-eligibility-criteria" className="rounded-2xl border border-slate-200 bg-white p-5 hover:border-blue-300 hover:shadow-md"><h2 className="font-bold text-navy-900">Read the guide</h2><p className="mt-1 text-sm text-slate-600">Age, income, credit score and loan-to-value limits.</p></Link>
      </div>
      <section className="mt-12" aria-labelledby="loan-info">
        <h2 id="loan-info" className="text-2xl font-extrabold text-navy-900">Loan information</h2>
        <p className="mt-1 text-sm text-slate-600">Rates and fees change often. Always confirm the latest figures with the lender before you apply.</p>
        {loans.length > 0 ? (
          <div className="mt-5 grid gap-5 md:grid-cols-2">{loans.map((l) => <LoanCard key={l._id} l={l} />)}</div>
        ) : (
          <p className="mt-5 rounded-2xl border border-dashed border-slate-300 p-8 text-center text-slate-500">Loan information will appear here soon.</p>
        )}
      </section>
    </div>
  );
}
