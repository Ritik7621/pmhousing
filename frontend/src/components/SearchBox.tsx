"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Search, FileText, BookOpen, Bell } from "lucide-react";

const typeIcon: Record<string, any> = { scheme: FileText, guide: BookOpen, update: Bell };

export default function SearchBox({ initial = "", big = false }: { initial?: string; big?: boolean }) {
  const [q, setQ] = useState(initial);
  const [hits, setHits] = useState<{ title: string; href: string; type: string }[]>([]);
  const router = useRouter();

  useEffect(() => {
    if (q.trim().length < 2) { setHits([]); return; }
    const t = setTimeout(async () => {
      try { const r = await fetch(`/api/search?q=${encodeURIComponent(q)}&limit=5`); setHits((await r.json()).results ?? []); }
      catch { setHits([]); }
    }, 250);
    return () => clearTimeout(t);
  }, [q]);

  return (
    <div className="relative w-full">
      <form role="search" onSubmit={(e) => { e.preventDefault(); if (q.trim()) router.push(`/search?q=${encodeURIComponent(q.trim())}`); }}>
        <label htmlFor={big ? "hero-search" : "site-search"} className="sr-only">Search</label>
        <div className={`flex items-center gap-2 rounded-2xl border border-slate-200 bg-white pl-4 pr-2 shadow-sm transition focus-within:border-blue-600 focus-within:ring-4 focus-within:ring-blue-100 ${big ? "py-2 shadow-lg shadow-blue-900/5" : "py-1"}`}>
          <Search className="shrink-0 text-slate-400" size={20} />
          <input id={big ? "hero-search" : "site-search"} value={q} onChange={(e) => setQ(e.target.value)} type="search" autoComplete="off"
            placeholder="Search schemes, benefits, documents or services..."
            className={`w-full min-w-0 bg-transparent outline-none placeholder:text-slate-400 ${big ? "py-2.5 text-base" : "py-2 text-sm"}`} />
          <button aria-label="Search" className="shrink-0 rounded-xl bg-blue-700 px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-blue-800 sm:px-5"><Search size={18} className="sm:hidden" /><span className="hidden sm:inline">Search</span></button>
        </div>
      </form>
      {hits.length > 0 && (
        <ul className="absolute z-30 mt-2 w-full overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-xl">
          {hits.map((h) => { const I = typeIcon[h.type] ?? FileText; return (
            <li key={h.href + h.title}>
              <Link href={h.href} className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-blue-50">
                <I size={16} className="shrink-0 text-blue-700" />
                <span className="flex-1 font-medium text-slate-800">{h.title}</span>
                <span className="text-xs capitalize text-slate-500">{h.type}</span>
              </Link>
            </li>); })}
        </ul>
      )}
    </div>
  );
}
