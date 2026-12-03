import Link from "next/link";
import type { Metadata } from "next";
import SearchBox from "@/components/SearchBox";
import { EmptyState } from "@/components/ui/States";
import { Pill } from "@/components/ui/Badge";
import { searchAll } from "@/services/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Search", robots: { index: false } };

const tabs = [["", "All"], ["scheme", "Schemes"], ["guide", "Guides"], ["update", "Updates"]];
const popular = ["aadhaar", "pan", "ration", "housing", "scholarship", "loan"];

export default async function SearchPage({ searchParams }: { searchParams: { q?: string; type?: string } }) {
  const q = (searchParams.q ?? "").trim().slice(0, 100);
  const hits = q.length >= 2 ? await searchAll(q, searchParams.type || undefined) : [];
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="mb-5 text-3xl font-extrabold text-navy-900">Search</h1>
      <SearchBox initial={q} />
      {q.length >= 2 && (
        <div className="mt-5 flex flex-wrap gap-2">{tabs.map(([t, l]) => <Link key={l} href={`/search?q=${encodeURIComponent(q)}${t ? `&type=${t}` : ""}`} className={`rounded-full border px-4 py-2 text-sm font-semibold ${(searchParams.type ?? "") === t ? "border-blue-700 bg-blue-50 text-blue-800" : "border-slate-200"}`}>{l}</Link>)}</div>
      )}
      <div className="mt-6 space-y-3">
        {q.length < 2 ? (
          <div><p className="text-sm font-semibold text-slate-700">Popular searches</p><div className="mt-2 flex flex-wrap gap-2">{popular.map((p) => <Link key={p} href={`/search?q=${p}`} className="rounded-full border border-slate-200 px-3 py-1.5 text-sm hover:border-blue-600">{p}</Link>)}</div></div>
        ) : hits.length === 0 ? (
          <EmptyState title={`No results for "${q}"`} text="Check the spelling or try a broader word such as housing, loan or scholarship." href="/schemes" cta="Browse all schemes" />
        ) : hits.map((h) => (
          <Link key={h.href + h.title} href={h.href} className="block rounded-2xl border border-slate-100 bg-white p-5 shadow-sm hover:shadow-md">
            <Pill tone="slate">{h.type}</Pill><h2 className="mt-2 font-bold text-slate-900">{h.title}</h2><p className="mt-1 text-sm text-slate-600">{h.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
