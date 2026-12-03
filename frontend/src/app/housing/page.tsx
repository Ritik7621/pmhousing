import Link from "next/link";
import type { Metadata } from "next";
import { Notice } from "@/components/ui/States";
export const metadata: Metadata = { title: "Housing", description: "Housing support information and home loan tools." };

export default function HousingPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Housing</h1>
      <p className="mt-2 text-slate-600">Housing schemes, documents and home loan tools.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Link href="/schemes?category=housing" className="rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">Housing schemes</h2><p className="mt-1 text-sm text-slate-600">Browse housing schemes and official links.</p></Link>
        <Link href="/housing/home-loan-emi-calculator" className="rounded-2xl border border-slate-100 p-6 shadow-sm hover:shadow-md"><h2 className="font-bold">EMI & loan eligibility calculators</h2><p className="mt-1 text-sm text-slate-600">Estimate your monthly EMI and borrowing power.</p></Link>
      </div>
      <div className="mt-8"><Notice>Property listings (buy, rent, post a property) arrive in Phase 2 of PMHousing. They are not available yet.</Notice></div>
    </div>
  );
}
