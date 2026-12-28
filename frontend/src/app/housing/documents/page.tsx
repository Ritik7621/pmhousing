import Link from "next/link";
import type { Metadata } from "next";
import { Scale } from "lucide-react";
import DocChecklist from "@/components/DocChecklist";
import { BUY_CRITERIA, BUY_DOCS, LOTTERY_CRITERIA, LOTTERY_DOCS, RENT_CRITERIA, RENT_DOCS, SELLER_DOCS, SELL_CRITERIA } from "@/lib/documentGuides";

export const metadata: Metadata = {
  title: "Buy, Sell, Rent or Apply for MHADA / CIDCO: Eligibility and Documents",
  description: "Who can buy, sell or rent a home in Maharashtra, who can apply for an MHADA or CIDCO lottery, and the documents you need.",
};

const TABS = [
  { key: "buy", label: "Buy", name: "buy a property", criteria: BUY_CRITERIA, docs: BUY_DOCS, guide: ["/guides/buying-property-in-maharashtra", "Read the guide to buying in Maharashtra"] },
  { key: "sell", label: "Sell", name: "sell a property", criteria: SELL_CRITERIA, docs: SELLER_DOCS, guide: ["/guides/selling-property-in-maharashtra", "Read the guide to selling in Maharashtra"] },
  { key: "lottery", label: "MHADA / CIDCO", name: "apply for an MHADA or CIDCO lottery", criteria: LOTTERY_CRITERIA, docs: LOTTERY_DOCS, guide: ["/guides/mhada-and-cidco-lottery-criteria", "Read: MHADA and CIDCO criteria compared"] },
  { key: "rent", label: "Rent", name: "rent a home", criteria: RENT_CRITERIA, docs: RENT_DOCS, guide: ["/guides/renting-a-home-in-maharashtra", "Read the guide to renting in Maharashtra"] },
] as const;

export default function HousingDocumentsPage({ searchParams }: { searchParams: { for?: string } }) {
  const tab = TABS.find((t) => t.key === searchParams.for) ?? TABS[0];
  return (
    <div className="mx-auto max-w-4xl px-4 py-10">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/property" className="hover:underline">Property</Link> / <span className="text-slate-700">Eligibility and documents</span></nav>
      <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Buy, sell, rent or apply for MHADA / CIDCO: eligibility and documents</h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-600">Choose what you want to do. First check that you meet the criteria, then gather the papers.</p>

      <nav aria-label="Buy, sell or rent" className="mt-6 flex flex-wrap gap-2">
        {TABS.map((t) => (
          <Link key={t.key} href={`/housing/documents?for=${t.key}`} aria-current={t.key === tab.key ? "page" : undefined}
            className={`rounded-full border px-5 py-2 text-sm font-semibold ${t.key === tab.key ? "border-blue-700 bg-blue-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-600 hover:text-blue-700"}`}>{t.label}</Link>
        ))}
      </nav>

      <section className="mt-8" aria-labelledby="criteria">
        <h2 id="criteria" className="text-2xl font-extrabold text-navy-900">Eligibility criteria to {tab.name}</h2>
        <div className="mt-4"><DocChecklist key={`${tab.key}-c`} groups={tab.criteria} label="met" /></div>
      </section>

      <section className="mt-12" aria-labelledby="docs">
        <h2 id="docs" className="text-2xl font-extrabold text-navy-900">Documents required to {tab.name}</h2>
        <div className="mt-4"><DocChecklist key={`${tab.key}-d`} groups={tab.docs} /></div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        {tab.key === "sell" && <Link href="/property/sell" className="btn-primary">Sell your property</Link>}
        {tab.key === "buy" && <Link href="/property?purpose=buy" className="btn-primary">Browse homes for sale</Link>}
        {tab.key === "rent" && <Link href="/property?purpose=rent" className="btn-primary">Homes for rent</Link>}
        {tab.key === "lottery" && <Link href="/schemes?category=housing" className="btn-primary">See MHADA and CIDCO schemes</Link>}
        <Link href={tab.guide[0]} className="btn-ghost">{tab.guide[1]}</Link>
        <Link href="/maharashtra" className="btn-ghost">Maharashtra property rules</Link>
      </div>
      <p className="mt-8 flex items-start gap-2 text-xs leading-relaxed text-slate-500"><Scale size={14} className="mt-0.5 shrink-0" />This is general information, not legal advice. Rules, stamp duty and fees change by notification and differ by property. Confirm on the IGR Maharashtra website and talk to a property lawyer before you pay or sign anything.</p>
    </div>
  );
}
