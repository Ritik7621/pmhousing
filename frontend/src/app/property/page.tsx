import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import PropertyCard from "@/components/PropertyCard";
import { EmptyState } from "@/components/ui/States";
import { listProperties } from "@/services/property";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Property: Buy and Rent", description: "Browse properties to buy or rent. Listings are checked before they are published." };
type SP = { q?: string; purpose?: string; type?: string; bhk?: string; min?: string; max?: string; page?: string };
const sel = "h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

export default async function PropertyPage({ searchParams }: { searchParams: SP }) {
  const page = Number(searchParams.page ?? 1) || 1;
  const data = await listProperties({ ...searchParams, page });
  const href = (over: Partial<SP>) => { const u = new URLSearchParams(); for (const [k, v] of Object.entries({ ...searchParams, ...over })) if (v) u.set(k, String(v)); const s = u.toString(); return `/property${s ? `?${s}` : ""}`; };
  const tab = (on: boolean) => `rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${on ? "border-blue-700 bg-blue-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-500"}`;
  return (
    <>
      <section className="bg-[#f3f7ff]"><div className="mx-auto max-w-7xl px-4 py-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Property</h1>
        <p className="mt-2 max-w-2xl text-slate-600">Find a home to buy or rent. Every listing is reviewed before it is published.</p>
        <div className="mt-5 flex flex-wrap gap-2">
          <Link href={href({ purpose: undefined, page: undefined })} className={tab(!searchParams.purpose)}>All</Link>
          <Link href={href({ purpose: "buy", page: undefined })} className={tab(searchParams.purpose === "buy")}>Buy</Link>
          <Link href={href({ purpose: "rent", page: undefined })} className={tab(searchParams.purpose === "rent")}>Rent</Link>
          <span className="ml-auto flex flex-wrap gap-2"><Link href="/property/sell" className="rounded-full border border-emerald-600 bg-white px-5 py-2.5 text-sm font-semibold text-emerald-700 hover:bg-emerald-50">Sell your property</Link><Link href="/property/post" className="rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700">Post a property</Link></span>
        </div>
        <form className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr_auto]" role="search">
          <div className="relative"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" /><input name="q" defaultValue={searchParams.q} placeholder="City or locality" aria-label="City or locality" className={`${sel} w-full pl-10`} /></div>
          <select name="type" defaultValue={searchParams.type ?? ""} aria-label="Property type" className={sel}><option value="">Any type</option>{["apartment", "house", "villa", "plot", "commercial"].map((t) => <option key={t} value={t} className="capitalize">{t}</option>)}</select>
          <select name="bhk" defaultValue={searchParams.bhk ?? ""} aria-label="BHK" className={sel}><option value="">Any BHK</option>{["1", "2", "3", "4"].map((b) => <option key={b} value={b}>{b === "4" ? "4+ BHK" : `${b} BHK`}</option>)}</select>
          <input name="min" type="number" inputMode="numeric" min={0} defaultValue={searchParams.min} placeholder="Min price (Rs)" aria-label="Minimum price" className={sel} />
          <input name="max" type="number" inputMode="numeric" min={0} defaultValue={searchParams.max} placeholder="Max price (Rs)" aria-label="Maximum price" className={sel} />
          {searchParams.purpose && <input type="hidden" name="purpose" value={searchParams.purpose} />}
          <button className="btn-primary h-11 py-0">Search</button>
        </form>
      </div></section>
      <div className="mx-auto max-w-7xl px-4 py-8">
        <p className="text-sm text-slate-500">{data.total} propert{data.total === 1 ? "y" : "ies"} found</p>
        {data.items.length === 0 ? <div className="mt-4"><EmptyState title="No properties found" text="Try another city, or remove some filters." href="/property" cta="Clear filters" /></div>
          : <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((p) => <PropertyCard key={p._id} p={p} />)}</div>}
        {data.pages > 1 && <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
          {data.page > 1 && <Link href={href({ page: String(data.page - 1) })} className="btn-ghost py-2">Previous</Link>}
          <span className="text-sm text-slate-600">Page {data.page} of {data.pages}</span>
          {data.page < data.pages && <Link href={href({ page: String(data.page + 1) })} className="btn-ghost py-2">Next</Link>}
        </nav>}
        <p className="mt-10 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">PMHousing shows listings posted by owners, agents and builders. We do not sell property and we do not guarantee any listing. Check RERA registration and all papers yourself before you pay anyone.</p>
      </div>
    </>
  );
}
