import Link from "next/link";
import type { Metadata } from "next";
import { ShieldAlert, Scale, IndianRupee } from "lucide-react";
import DocChecklist from "@/components/DocChecklist";
import { SELLER_DOCS, SELL_CRITERIA } from "@/lib/documentGuides";

export const metadata: Metadata = {
  title: "Sell Your Property: documents required and how it works",
  description: "Checklist of documents needed to sell a house, flat or plot in India, and how to list your property on PMHousing.",
};

const steps = [
  ["Collect your papers", "Use the checklist below. Having ownership papers, tax receipts and NOCs ready makes buyers trust you and saves weeks."],
  ["Post your property for sale", "Log in, fill in the property details and tick the papers you have. Do not put your phone number in the description."],
  ["We review the listing", "Our team checks every listing before it goes live. You will see it in the Property section once it is approved."],
  ["Buyers send enquiries", "Interested buyers contact you through the enquiry form on your listing."],
  ["Agree the price and sign an agreement to sell", "Put the price, advance amount and registration date in writing. Take payments through the bank."],
  ["Register the sale deed", "Seller, buyer and two witnesses go to the Sub-Registrar office with the papers. Ownership changes only after registration."],
];

export default function SellPage() {
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/property" className="hover:underline">Property</Link> / <span className="text-slate-700">Sell your property</span></nav>
          <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Sell your property</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">Know which documents you need, then list your house, flat or plot for buyers to find.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/property/post?for=sale" className="btn-primary">Post your property for sale</Link>
            <a href="#eligibility" className="btn-ghost">Eligibility and documents</a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-4xl space-y-12 px-4 py-10">
        <section>
          <h2 className="text-2xl font-extrabold text-navy-900">How selling works</h2>
          <ol className="mt-5 space-y-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="flex gap-4">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white">{i + 1}</span>
                <div><h3 className="font-bold text-navy-900">{t}</h3><p className="mt-0.5 text-[15px] leading-relaxed text-slate-700">{d}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section id="eligibility" className="scroll-mt-24">
          <h2 className="text-2xl font-extrabold text-navy-900">Who can sell: eligibility criteria</h2>
          <p className="mt-1 text-slate-600">Check these before you list the property.</p>
          <div className="mt-4"><DocChecklist groups={SELL_CRITERIA} label="met" /></div>
        </section>

        <section id="documents" className="scroll-mt-24">
          <h2 className="text-2xl font-extrabold text-navy-900">Documents required to sell a property</h2>
          <p className="mt-1 text-slate-600">Not every item applies to every property. Flats, plots, inherited property and builder sales need different papers.</p>
          <div className="mt-4"><DocChecklist groups={SELLER_DOCS} /></div>
        </section>

        <section className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="flex items-center gap-2 font-bold text-navy-900"><IndianRupee size={18} className="text-blue-700" />Costs and tax to plan for</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>Stamp duty and registration charges are set by each state.</li>
              <li>Tax (such as TDS and capital gains tax) may apply on the sale. The rules change, so ask a chartered accountant before you sign.</li>
              <li>Clear the home loan, property tax and society dues before registration.</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h3 className="flex items-center gap-2 font-bold text-navy-900"><ShieldAlert size={18} className="text-amber-600" />Protect yourself from fraud</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
              <li>Never hand over original papers before the sale deed is registered.</li>
              <li>Take payment through the bank, not in cash, and keep receipts.</li>
              <li>Check the buyer&apos;s ID and sign an agreement before taking any advance.</li>
              <li>Never share an OTP or banking password with anyone.</li>
            </ul>
          </div>
        </section>

        <p className="rounded-2xl bg-blue-50 p-4 text-sm text-slate-700">Selling in Maharashtra? Read <Link href="/guides/selling-property-in-maharashtra" className="font-semibold text-blue-700 underline">documents and steps for Maharashtra</Link> (7/12, Property Card, Ferfar, Index II) and the <Link href="/maharashtra" className="font-semibold text-blue-700 underline">Maharashtra property rules</Link>.</p>

        <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
          <Scale size={18} className="mt-0.5 shrink-0" />
          <p>This page is general information, not legal or tax advice. Documents and charges differ by state and by property. Talk to a property lawyer and a chartered accountant before you sell. PMHousing does not buy or sell property and does not take part in any deal.</p>
        </div>

        <div className="rounded-3xl bg-navy-900 p-8 text-center text-white">
          <h2 className="text-2xl font-extrabold">Ready to list your property?</h2>
          <p className="mx-auto mt-2 max-w-xl text-slate-200">It takes a few minutes. Your listing is checked by our team before it goes live.</p>
          <Link href="/property/post?for=sale" className="btn-primary mt-5 bg-emerald-600 hover:bg-emerald-700">Post your property for sale</Link>
        </div>
      </div>
    </>
  );
}
