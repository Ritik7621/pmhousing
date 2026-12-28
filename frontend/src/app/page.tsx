import Link from "next/link";
import { Sparkles, Building2, ArrowRight, Home, Landmark, ClipboardCheck, Mail, Search, KeyRound, FileText, Tag, type LucideIcon } from "lucide-react";
import SearchBox from "@/components/SearchBox";
import HeroBackground from "@/components/HeroBackground";
import PropertyCard from "@/components/PropertyCard";
import { featuredProperties } from "@/services/property";
import ArticleCard from "@/components/ArticleCard";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { listArticles } from "@/services/data";

export const dynamic = "force-dynamic";

const situations: { Icon: LucideIcon; text: string; href: string }[] = [
  { Icon: Home, text: "I want to buy, rent or build a house", href: "/property" },
  { Icon: Landmark, text: "I want to plan a home loan", href: "/housing/home-loan-emi-calculator" },
];
const cats: { Icon: LucideIcon; bg: string; fg: string; title: string; desc: string; href: string }[] = [
  { Icon: Home, bg: "bg-blue-50", fg: "text-blue-700", title: "Housing Schemes", desc: "MHADA, CIDCO, PMAY and other Maharashtra housing schemes", href: "/schemes?category=housing" },
  { Icon: Landmark, bg: "bg-emerald-50", fg: "text-emerald-700", title: "Home Loan Schemes", desc: "Interest subsidies that make a home loan cheaper", href: "/schemes?category=home-loans" },
  { Icon: Building2, bg: "bg-amber-50", fg: "text-amber-700", title: "Buy, Sell or Rent a Home", desc: "Browse homes and list your own property", href: "/property" },
  { Icon: Tag, bg: "bg-emerald-50", fg: "text-emerald-700", title: "Home Loan Eligibility & Documents", desc: "What lenders check and the papers to keep ready", href: "/loans/documents" },
  { Icon: FileText, bg: "bg-blue-50", fg: "text-blue-700", title: "Buy / Sell / Rent: Eligibility & Documents", desc: "Who can buy, sell or rent, and the papers you need", href: "/housing/documents" },
  { Icon: KeyRound, bg: "bg-amber-50", fg: "text-amber-700", title: "Check My Eligibility", desc: "See which housing and loan schemes you may qualify for", href: "/eligibility" },
];
const steps = [
  { t: "Search or browse", d: "Find a housing or home loan scheme by name or category." },
  { t: "Check your eligibility", d: "Answer a few questions to see which schemes may match." },
];
const sample = [
  ["Sample housing scheme", "Potentially Eligible", "bg-emerald-400/20 text-emerald-200"],
  ["Sample home loan subsidy", "More Information Required", "bg-amber-400/20 text-amber-200"],
  ["Sample stamp duty concession", "Likely Not Eligible", "bg-white/10 text-slate-300"],
];
const popularGuides = [["Home Loan", "/guides/home-loan-basics"], ["Housing Documents", "/guides/housing-documents-checklist"]];

export default async function HomePage() {
  const [guides, props] = await Promise.all([listArticles({ limit: 6 }), featuredProperties(3)]);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden">
        <HeroBackground />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-yellow-400/70 bg-yellow-100 px-4 py-1.5 text-sm font-semibold text-navy-900"><Sparkles size={16} className="text-amber-600" />Maharashtra housing, home loans & property in one place</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-navy-900 sm:text-5xl lg:text-[3.4rem]">Maharashtra Housing Schemes, Home Loans & Property — <span className="rounded-lg bg-gradient-to-t from-yellow-300/90 to-yellow-200/20 px-1.5">Made Simple</span></h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700">Find Maharashtra housing and home loan schemes, check your eligibility, and learn the rules and documents for buying, selling or renting a home.</p>
            <div className="mt-8 max-w-2xl"><SearchBox big /></div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/eligibility" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-800">Check My Eligibility <ArrowRight size={18} /></Link>
              <Link href="/property" className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-900/20 bg-white/80 px-6 py-3 text-sm font-semibold text-navy-900 transition-colors hover:bg-white"><Building2 size={18} />Browse Property</Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-yellow-900/10 ring-1 ring-yellow-200/70">
              <h2 className="text-lg font-bold text-navy-900">What do you need help with?</h2>
              <ul className="mt-4 space-y-3">
                {situations.map(({ Icon, text, href }) => (
                  <li key={href}>
                    <Link href={href} className="group flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-4 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700 group-hover:bg-white"><Icon size={20} /></span>
                      <span className="flex-1">{text}</span>
                      <ArrowRight size={16} className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/eligibility" className="mt-4 flex items-center gap-3 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700">
                <ClipboardCheck size={20} /><span className="flex-1">Not sure? Check what I qualify for</span><ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* POPULAR SEARCHES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Popular Searches</h2>
        <p className="mt-2 text-slate-600">Pick what you are looking for.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
          {cats.map((c) => (
            <Link key={c.title} href={c.href} className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-lg">
              <span className={`grid h-11 w-11 place-items-center rounded-xl ${c.fg} ${c.bg}`}><c.Icon size={22} /></span>
              <h3 className="mt-4 text-base font-bold text-slate-900">{c.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{c.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-700">Explore <ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></span>
            </Link>))}
        </div>
      </section>

      {/* FEATURED PROPERTY */}
      {props.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Featured Property</h2><Link href="/property" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">All properties <ArrowRight size={16} /></Link></div>
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{props.map((p) => <PropertyCard key={p._id} p={p} />)}</div>
        </section>
      )}

      {/* ELIGIBILITY BANNER */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="grid gap-8 rounded-3xl bg-navy-900 p-8 text-white lg:grid-cols-2 lg:p-12">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">Find Housing & Home Loan Schemes You May Qualify For</h2>
            <p className="mt-3 max-w-md text-blue-100">Answer a few questions about your age, income, family and housing. We compare them with each scheme's eligibility rules.</p>
            <Link href="/eligibility" className="btn-green mt-6 px-6">Check Eligibility <ArrowRight size={18} /></Link>
            <p className="mt-4 text-xs text-blue-200">Results are informational. They are not a government approval or guarantee.</p>
          </div>
          <div className="rounded-2xl bg-white/5 p-5" aria-label="Example result, not real data">
            <p className="mb-3 text-xs font-semibold text-blue-200">Example of what you will see (not real data)</p>
            <ul className="space-y-2.5">
              {sample.map(([n, s, c]) => (<li key={n} className="flex flex-col items-start gap-2 rounded-xl bg-white/5 px-4 py-3 text-sm sm:flex-row sm:items-center sm:justify-between sm:gap-3"><span className="font-semibold">{n}</span><span className={`rounded-full px-2.5 py-1 text-xs font-bold ${c}`}>{s}</span></li>))}
            </ul>
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900">How PMHousing works</h2>
        <ol className="mt-8 grid max-w-3xl gap-5 md:grid-cols-2">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-700 text-base font-extrabold text-white">{i + 1}</span>
              <div><h3 className="font-bold text-slate-900">{s.t}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* GUIDES */}
      <section className="mx-auto max-w-7xl px-4 pb-16">
        <div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Featured Guides</h2><Link href="/guides" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">All guides <ArrowRight size={16} /></Link></div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{guides.map((g) => <ArticleCard key={g._id} a={g} />)}</div>
      </section>

      {/* POPULAR GUIDES */}
      <section className="mx-auto max-w-7xl px-4">
        <h2 className="text-xl font-bold text-navy-900">Popular Guides</h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {popularGuides.map(([l, h]) => (<li key={l}><Link href={h} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"><Search size={14} />{l}</Link></li>))}
        </ul>
      </section>

      {/* NEWSLETTER */}
      <section className="mx-auto mt-16 max-w-7xl px-4">
        <div className="rounded-3xl bg-emerald-50 px-6 py-10 text-center sm:px-10">
          <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-white text-emerald-700 shadow-sm"><Mail size={24} /></span>
          <h2 className="mt-4 text-2xl font-extrabold text-navy-900">Get updates by email (optional)</h2>
          <p className="mx-auto mb-6 mt-2 max-w-md text-sm text-slate-600">Occasional emails about scheme updates and new guides. You can unsubscribe at any time.</p>
          <NewsletterForm />
        </div>
      </section>
    </>
  );
}
