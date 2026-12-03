import Link from "next/link";
import { Sparkles, Building2, ArrowRight, ShieldCheck, ExternalLink, CalendarCheck, Lock, Home, Wheat, GraduationCap, FileText, Landmark, ClipboardCheck, Mail, Search, type LucideIcon } from "lucide-react";
import SearchBox from "@/components/SearchBox";
import HeroArt from "@/components/HeroArt";
import PropertyCard from "@/components/PropertyCard";
import { featuredProperties } from "@/services/property";
import ArticleCard from "@/components/ArticleCard";
import UpdateCard from "@/components/UpdateCard";
import NewsletterForm from "@/components/forms/NewsletterForm";
import { listArticles, listUpdates } from "@/services/data";
import { catStyle } from "@/lib/categories";

export const dynamic = "force-dynamic";

const situations: { Icon: LucideIcon; text: string; href: string }[] = [
  { Icon: Home, text: "I want to buy, rent or build a house", href: "/property" },
  { Icon: Wheat, text: "I am a farmer", href: "/schemes?category=farmers" },
  { Icon: GraduationCap, text: "I am a student", href: "/schemes?category=education" },
  { Icon: FileText, text: "I need a document (Aadhaar, PAN, ration card)", href: "/services" },
  { Icon: Landmark, text: "I want to plan a home loan", href: "/housing/home-loan-emi-calculator" },
];
const trust: { Icon: LucideIcon; title: string; text: string }[] = [
  { Icon: ShieldCheck, title: "Independent", text: "Not a government website" },
  { Icon: ExternalLink, title: "Official links", text: "Source shown on every scheme" },
  { Icon: CalendarCheck, title: "Dates shown", text: "Last-verified date on content" },
  { Icon: Lock, title: "Your data is safe", text: "We never ask for Aadhaar or PAN" },
];
const cats = [
  { key: "housing", title: "Housing & Welfare", desc: "Housing support, subsidies and welfare programmes. A good place to start if you are planning a home.", href: "/schemes?category=housing", cls: "col-span-2 lg:row-span-2", big: true },
  { key: "farmers", title: "Farmers", desc: "Agriculture and farmer support", href: "/schemes?category=farmers", cls: "" },
  { key: "women-family", title: "Women & Family", desc: "Support for women and families", href: "/schemes?category=women-family", cls: "" },
  { key: "education", title: "Students & Education", desc: "Scholarships and education support", href: "/schemes?category=education", cls: "" },
  { key: "healthcare", title: "Healthcare", desc: "Health cover and medical schemes", href: "/schemes?category=healthcare", cls: "" },
  { key: "employment", title: "Jobs & Skills", desc: "Employment and skill development", href: "/schemes?category=employment", cls: "" },
  { key: "financial-guides", title: "Loans & Financial Support", desc: "Home loans, EMI tools and financial aid", href: "/loans", cls: "" },
  { key: "citizen-services", title: "Documents & Citizen Services", desc: "Aadhaar, PAN, ration card, voter ID and certificates, with step-by-step guides", href: "/services", cls: "col-span-2" },
];
const steps = [
  { t: "Search or browse", d: "Find a scheme by name, category or state." },
  { t: "Check your eligibility", d: "Answer a few questions to see which schemes may match." },
  { t: "Apply on the official site", d: "Every page links to the government source. We never apply on your behalf." },
];
const sample = [
  ["Sample housing scheme", "Potentially Eligible", "bg-emerald-400/20 text-emerald-200"],
  ["Sample scholarship", "More Information Required", "bg-amber-400/20 text-amber-200"],
  ["Sample farmer scheme", "Likely Not Eligible", "bg-white/10 text-slate-300"],
];
const popular = [["Aadhaar", "/search?q=aadhaar"], ["PAN Card", "/search?q=pan"], ["Ration Card", "/search?q=ration"], ["Voter ID", "/search?q=voter"], ["Scheme applications", "/schemes"], ["Housing documents", "/search?q=housing"], ["Home loans", "/housing/home-loan-emi-calculator"]];

export default async function HomePage() {
  const [guides, updates, props] = await Promise.all([listArticles({ limit: 6 }), listUpdates(3), featuredProperties(3)]);
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-900">
        <HeroArt />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-900/90 via-navy-900/55 to-navy-900/10" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-14 lg:grid-cols-12 lg:gap-12 lg:py-24">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur"><Sparkles size={16} className="text-emerald-300" />Schemes, Property & Public Services in one place</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[3.4rem]">Government Schemes, Housing & Public Services — Made Simple</h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-blue-100">Find government schemes, check eligibility, explore housing support, understand loans, and access important public services in one place.</p>
            <div className="mt-8 max-w-2xl"><SearchBox big /></div>
            <p className="mt-4 flex flex-wrap items-center gap-2 text-sm text-blue-200">
              <span>Popular:</span>
              {popular.slice(0, 4).map(([l, h]) => <Link key={l} href={h} className="rounded-full border border-white/25 bg-white/10 px-3 py-1 font-medium text-white backdrop-blur hover:bg-white/20">{l}</Link>)}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/schemes" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-500">Explore Government Schemes <ArrowRight size={18} /></Link>
              <Link href="/eligibility" className="inline-flex items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">Check My Eligibility</Link>
              <Link href="/property" className="inline-flex items-center justify-center gap-2 rounded-xl px-3 py-3 text-sm font-semibold text-emerald-300 hover:text-emerald-200"><Building2 size={18} />Browse Property</Link>
            </div>
          </div>
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-white p-6 shadow-2xl shadow-navy-900/30">
              <h2 className="text-lg font-bold text-navy-900">What do you need help with?</h2>
              <ul className="mt-4 space-y-2">
                {situations.map(({ Icon, text, href }) => (
                  <li key={href}>
                    <Link href={href} className="group flex items-center gap-3 rounded-xl border border-slate-200 px-3.5 py-3 text-sm font-semibold text-slate-800 transition hover:border-blue-400 hover:bg-blue-50">
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-50 text-blue-700 group-hover:bg-white"><Icon size={18} /></span>
                      <span className="flex-1">{text}</span>
                      <ArrowRight size={16} className="text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" />
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href="/eligibility" className="mt-3 flex items-center gap-3 rounded-xl bg-emerald-600 px-4 py-3.5 text-sm font-bold text-white transition-colors hover:bg-emerald-700">
                <ClipboardCheck size={20} /><span className="flex-1">Not sure? Check what I qualify for</span><ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TRUST STRIP */}
      <section className="border-b border-slate-200 bg-white">
        <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-5 px-4 py-6 lg:grid-cols-4">
          {trust.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-start gap-3">
              <Icon size={22} className="mt-0.5 shrink-0 text-emerald-600" />
              <div><p className="text-sm font-bold text-slate-900">{title}</p><p className="text-xs leading-snug text-slate-500">{text}</p></div>
            </li>
          ))}
        </ul>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Popular Categories</h2>
        <p className="mt-2 text-slate-600">Pick the area you need help with.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {cats.map((c) => { const s = catStyle(c.key); return (
            <Link key={c.title} href={c.href} className={`group flex flex-col rounded-2xl border p-5 transition hover:border-blue-300 hover:shadow-lg ${c.big ? "border-blue-100 bg-blue-50 p-7" : "border-slate-200 bg-white"} ${c.cls}`}>
              <span className={`grid place-items-center rounded-xl ${s.fg} ${c.big ? "h-14 w-14 bg-white shadow-sm" : `h-11 w-11 ${s.bg}`}`}><s.Icon size={c.big ? 28 : 22} /></span>
              <h3 className={`mt-4 font-bold text-slate-900 ${c.big ? "text-2xl" : "text-base"}`}>{c.title}</h3>
              <p className={`mt-1.5 text-slate-600 ${c.big ? "max-w-sm text-base" : "text-sm"}`}>{c.desc}</p>
              <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-blue-700">Explore <ArrowRight size={16} className="transition group-hover:translate-x-0.5" /></span>
            </Link>); })}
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
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight">Find Government Schemes You May Qualify For</h2>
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
        <ol className="mt-8 grid gap-5 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.t} className="flex gap-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-blue-700 text-base font-extrabold text-white">{i + 1}</span>
              <div><h3 className="font-bold text-slate-900">{s.t}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{s.d}</p></div>
            </li>
          ))}
        </ol>
      </section>

      {/* GUIDES */}
      <section className="mx-auto max-w-7xl px-4">
        <div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Featured Guides</h2><Link href="/guides" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">All guides <ArrowRight size={16} /></Link></div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{guides.map((g) => <ArticleCard key={g._id} a={g} />)}</div>
      </section>

      {/* UPDATES */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <div className="flex items-end justify-between gap-4"><h2 className="text-3xl font-extrabold tracking-tight text-navy-900">Latest Verified Updates</h2><Link href="/updates" className="inline-flex items-center gap-1 text-sm font-semibold text-blue-700 hover:underline">All updates <ArrowRight size={16} /></Link></div>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">{updates.map((u) => <UpdateCard key={u._id} u={u} />)}</div>
      </section>

      {/* POPULAR GUIDES */}
      <section className="mx-auto max-w-7xl px-4">
        <h2 className="text-xl font-bold text-navy-900">Popular Guides</h2>
        <ul className="mt-4 flex flex-wrap gap-2.5">
          {popular.map(([l, h]) => (<li key={l}><Link href={h} className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-700 transition hover:border-blue-600 hover:text-blue-700"><Search size={14} />{l}</Link></li>))}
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
