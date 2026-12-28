import Link from "next/link";
import type { Metadata } from "next";
import { ExternalLink, Landmark, Percent, Scale, FileText, Building2 } from "lucide-react";
import SchemeCard from "@/components/SchemeCard";
import ArticleCard from "@/components/ArticleCard";
import { EmptyState } from "@/components/ui/States";
import { listArticles, listSchemes } from "@/services/data";

export const metadata: Metadata = {
  title: "Maharashtra Property Rules and Housing Schemes",
  description: "Stamp duty, registration fee, MahaRERA and land records for buying, selling or renting in Maharashtra, plus Maharashtra housing and home loan schemes.",
};
export const dynamic = "force-dynamic";
const PORTALS = [
  ["IGR Maharashtra: registration, stamp duty, Ready Reckoner rates", "https://igrmaharashtra.gov.in/"],
  ["MahaRERA: check a builder or project", "https://maharera.maharashtra.gov.in/"],
  ["Mahabhulekh: view 7/12, 8A and Property Card", "https://bhulekh.mahabhumi.gov.in/"],
  ["Digital Satbara: digitally signed 7/12 and 8A", "https://digitalsatbara.mahabhumi.gov.in/"],
  ["MHADA housing lottery portal", "https://housing.mhada.gov.in/"],
  ["Aaple Sarkar: domicile and income certificates (needed for MHADA)", "https://aaplesarkar.mahaonline.gov.in/"],
] as const;

export default async function MaharashtraPage() {
  const [schemes, guides] = await Promise.all([
    listSchemes({ perPage: 30 }),
    listArticles({ q: "Maharashtra", limit: 6 }),
  ]);
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Maharashtra Property Rules</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">The rules you need to know when you buy, sell or rent a home in Maharashtra, and the housing and home loan schemes that apply.</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/eligibility" className="btn-primary">Check my eligibility</Link>
            <Link href="/housing/documents" className="btn-ghost">Eligibility and documents</Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-14 px-4 py-10">
        <section aria-labelledby="rules">
          <h2 id="rules" className="text-2xl font-extrabold text-navy-900">Property rules at a glance</h2>
          <p className="mt-1 text-sm text-slate-500">Indicative figures as of December 2026. Rates change by notification, so confirm on the IGR Maharashtra website before you pay.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 font-bold text-navy-900"><Percent size={18} className="text-blue-700" />Stamp duty on a sale</h3>
              <ul className="mt-3 space-y-1.5 text-sm text-slate-700">
                <li><strong>Mumbai:</strong> 6% (5% + 1% metro cess)</li>
                <li><strong>Pune, Pimpri-Chinchwad, Thane, Nagpur:</strong> 7%</li>
                <li><strong>Women</strong> buying residential property in their own name: 1% less</li>
                <li>Other areas differ. Check your area.</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 font-bold text-navy-900"><FileText size={18} className="text-blue-700" />Registration fee</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">1% of the value, capped at Rs 30,000 for properties worth more than Rs 30 lakh. Duty is charged on the higher of the agreement value and the Ready Reckoner value.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 font-bold text-navy-900"><Building2 size={18} className="text-blue-700" />MahaRERA</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">A project larger than 500 sq m or with more than 8 apartments must be registered before it is advertised or sold. Registration numbers start with P. Check before you pay a booking amount.</p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5">
              <h3 className="flex items-center gap-2 font-bold text-navy-900"><Landmark size={18} className="text-blue-700" />Land records</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">7/12 (Satbara) for land, 8A for the landholder&apos;s account, Property Card for city survey property, and Ferfar for ownership changes. A digitally signed copy is accepted for bank and legal use.</p>
            </div>
          </div>
          <div className="mt-5 flex flex-wrap gap-3 text-sm">
            <Link href="/guides/buying-property-in-maharashtra" className="font-semibold text-blue-700 hover:underline">Read: buying property in Maharashtra</Link>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link href="/guides/selling-property-in-maharashtra" className="font-semibold text-blue-700 hover:underline">Read: selling property in Maharashtra</Link>
            <span aria-hidden="true" className="text-slate-300">|</span>
            <Link href="/guides/renting-a-home-in-maharashtra" className="font-semibold text-blue-700 hover:underline">Read: renting a home in Maharashtra</Link>
          </div>
        </section>

        <section aria-labelledby="portals">
          <h2 id="portals" className="text-2xl font-extrabold text-navy-900">Official Maharashtra portals</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {PORTALS.map(([label, url]) => (
              <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 text-sm font-medium text-slate-800 hover:border-blue-300 hover:bg-blue-50"><span>{label}</span><ExternalLink size={16} className="shrink-0 text-blue-700" /></a></li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="schemes">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <h2 id="schemes" className="text-2xl font-extrabold text-navy-900">Housing and home loan schemes</h2>
            <Link href="/schemes" className="text-sm font-semibold text-blue-700 hover:underline">Open in the scheme finder</Link>
          </div>
          {schemes.items.length ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{schemes.items.map((s) => <SchemeCard key={s.slug} s={s} />)}</div>
          ) : (
            <div className="mt-5"><EmptyState title="Schemes are not published yet" text="They appear after the data is loaded. Check back soon." href="/schemes" cta="Browse all schemes" /></div>
          )}
          <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-slate-500"><Scale size={14} className="mt-0.5 shrink-0" />PMHousing is not a government website. Amounts, limits and dates come from government pages and public reports checked in December 2026 and can change. Confirm on the official website before you apply.</p>
        </section>

        {guides.length > 0 && (
          <section aria-labelledby="guides">
            <h2 id="guides" className="text-2xl font-extrabold text-navy-900">Guides</h2>
            <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{guides.map((a) => <ArticleCard key={a.slug} a={a} />)}</div>
          </section>
        )}
      </div>
    </>
  );
}
