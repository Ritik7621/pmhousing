import Link from "next/link";
import type { Metadata } from "next";
import { Search } from "lucide-react";
import SchemeCard from "@/components/SchemeCard";
import { EmptyState } from "@/components/ui/States";
import { getCategories, getStates, listSchemes } from "@/services/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Government Schemes Directory", description: "Browse government schemes by category, state and level. Check official sources and eligibility." };

type SP = { q?: string; category?: string; level?: string; state?: string; page?: string };
const sel = "h-11 rounded-xl border border-slate-300 bg-white px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

export default async function SchemesPage({ searchParams }: { searchParams: SP }) {
  const page = Number(searchParams.page ?? 1) || 1;
  const [cats, states, data] = await Promise.all([getCategories(), getStates(), listSchemes({ ...searchParams, page })]);
  const href = (over: Partial<SP>) => {
    const u = new URLSearchParams();
    const m = { ...searchParams, ...over };
    for (const [k, v] of Object.entries(m)) if (v) u.set(k, String(v));
    const s = u.toString(); return `/schemes${s ? `?${s}` : ""}`;
  };
  const chip = (on: boolean) => `whitespace-nowrap rounded-full border px-4 py-2.5 text-sm font-semibold transition-colors ${on ? "border-blue-700 bg-blue-700 text-white" : "border-slate-200 bg-white text-slate-700 hover:border-blue-500 hover:text-blue-700"}`;

  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Government Schemes</h1>
          <p className="mt-2 max-w-2xl text-slate-600">Browse schemes and always confirm the details on the official source before you apply.</p>
          <form className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_auto]" role="search">
            <div className="relative sm:col-span-2 lg:col-span-1"><Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input name="q" defaultValue={searchParams.q} placeholder="Search schemes" aria-label="Search schemes" className={`${sel} w-full pl-10`} /></div>
            <select name="level" defaultValue={searchParams.level ?? ""} aria-label="Level" className={sel}>
              <option value="">Central & State</option><option value="central">Central Government</option><option value="state">State Government</option></select>
            <select name="state" defaultValue={searchParams.state ?? ""} aria-label="State" className={sel}>
              <option value="">All states</option>{states.map((s) => <option key={s._id} value={s.slug}>{s.name}</option>)}</select>
            {searchParams.category && <input type="hidden" name="category" value={searchParams.category} />}
            <button className="btn-primary h-11 py-0">Apply</button>
          </form>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-8">
        <div className="flex flex-wrap gap-2" role="navigation" aria-label="Categories">
          <Link scroll={false} href={href({ category: undefined, page: undefined })} className={chip(!searchParams.category)}>All categories</Link>
          {cats.map((c) => <Link scroll={false} key={c._id} href={href({ category: c.slug, page: undefined })} className={chip(searchParams.category === c.slug)}>{c.name}</Link>)}
        </div>
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-slate-500">{data.total} scheme{data.total === 1 ? "" : "s"} found</p>
          {(searchParams.q || searchParams.category || searchParams.level || searchParams.state) && <Link href="/schemes" className="text-sm font-semibold text-blue-700 hover:underline">Clear all filters</Link>}
        </div>
        {data.items.length === 0 ? (
          <div className="mt-4"><EmptyState title="No schemes match your filters" text="Try removing a filter or searching with a different word." href="/schemes" cta="Clear filters" /></div>
        ) : (
          <div className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{data.items.map((s) => <SchemeCard key={s._id} s={s} />)}</div>
        )}
        {data.pages > 1 && (
          <nav className="mt-10 flex items-center justify-center gap-3" aria-label="Pagination">
            {data.page > 1 && <Link href={href({ page: String(data.page - 1) })} className="btn-ghost py-2">Previous</Link>}
            <span className="text-sm text-slate-600">Page {data.page} of {data.pages}</span>
            {data.page < data.pages && <Link href={href({ page: String(data.page + 1) })} className="btn-ghost py-2">Next</Link>}
          </nav>
        )}
      </div>
    </>
  );
}
