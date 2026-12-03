import Link from "next/link";
import type { Metadata } from "next";
import ArticleCard from "@/components/ArticleCard";
import { EmptyState } from "@/components/ui/States";
import { listArticles } from "@/services/data";
import { ARTICLE_CATEGORIES } from "@/lib/constants";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Guides & Articles", description: "Simple guides on government schemes, documents, housing and loans." };

export default async function GuidesPage({ searchParams }: { searchParams: { category?: string; q?: string } }) {
  const items = await listArticles({ category: searchParams.category, q: searchParams.q });
  return (
    <div className="mx-auto max-w-7xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">Guides & Articles</h1>
      <form className="mt-5 flex max-w-md gap-2" role="search"><input name="q" defaultValue={searchParams.q} placeholder="Search guides" aria-label="Search guides" className="h-11 min-w-0 flex-1 rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100" />{searchParams.category && <input type="hidden" name="category" value={searchParams.category} />}<button className="shrink-0 rounded-xl bg-blue-700 px-4 text-sm font-semibold text-white hover:bg-blue-800">Search</button></form>
      <div className="mt-5 flex flex-wrap gap-2">
        <Link href="/guides" className={`rounded-full border px-3 py-1.5 text-sm ${!searchParams.category ? "border-blue-700 bg-blue-50 text-blue-800" : "border-slate-200"}`}>All</Link>
        {ARTICLE_CATEGORIES.map((c) => <Link key={c.slug} href={`/guides?category=${c.slug}`} className={`rounded-full border px-3 py-1.5 text-sm ${searchParams.category === c.slug ? "border-blue-700 bg-blue-50 text-blue-800" : "border-slate-200"}`}>{c.label}</Link>)}
      </div>
      <div className="mt-8">
        {items.length === 0 ? <EmptyState title="No guides found" text="Try another category or search word." href="/guides" cta="Show all guides" /> : <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{items.map((a) => <ArticleCard key={a._id} a={a} />)}</div>}
      </div>
    </div>
  );
}
