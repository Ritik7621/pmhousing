import Link from "next/link";
import type { Metadata } from "next";
import { Fingerprint, CreditCard, Vote, ShoppingBasket, Baby, Banknote, Users, MapPin, FileCheck2, BookOpen, ArrowRight, ShieldAlert, type LucideIcon } from "lucide-react";
import ArticleCard from "@/components/ArticleCard";
import { listArticles } from "@/services/data";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Citizen Services", description: "Guides for Aadhaar, PAN, voter ID, ration card, certificates and other citizen services, with official links." };

type Svc = { title: string; desc: string; Icon: LucideIcon; slug?: string; href?: string };
const services: Svc[] = [
  { title: "Aadhaar services", desc: "Updates and corrections to your Aadhaar details", Icon: Fingerprint, slug: "aadhaar-update-guide" },
  { title: "PAN services", desc: "Applying for or correcting a PAN card", Icon: CreditCard, slug: "pan-card-guide" },
  { title: "Voter ID", desc: "Voter ID registration and corrections", Icon: Vote, slug: "voter-id-guide" },
  { title: "Ration Card", desc: "Ration card applications and updates", Icon: ShoppingBasket, slug: "ration-card-guide" },
  { title: "Birth certificate", desc: "Documents required and official link", Icon: Baby, href: "/services/birth-certificate" },
  { title: "Income certificate", desc: "Documents required and official link", Icon: Banknote, href: "/services/income-certificate" },
  { title: "Caste certificate", desc: "Documents required and official link", Icon: Users, href: "/services/caste-certificate" },
  { title: "Residence certificate", desc: "Documents required and official link", Icon: MapPin, href: "/services/residence-certificate" },
  { title: "Government document updates", desc: "Latest changes in document rules", Icon: FileCheck2, href: "/updates" },
  { title: "Online application guides", desc: "All step-by-step guides in one list", Icon: BookOpen, href: "/guides" },
];

export default async function ServicesPage() {
  const guides = await listArticles({ category: "citizen-services" });
  const bySlug = new Map(guides.map((g) => [g.slug, g]));
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-7xl px-4 py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Citizen Services</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">Step-by-step guides for common documents and services, with the official website link on every guide.</p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-10">
        <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <ShieldAlert size={20} className="mt-0.5 shrink-0" />
          <p><strong>Stay safe:</strong> we never ask for your Aadhaar, PAN or OTP. Complete every application only on the official government website (usually ending in .gov.in or .nic.in), and do not pay agents extra money for services that have an official fee.</p>
        </div>

        <h2 className="mt-10 text-2xl font-extrabold text-navy-900">Choose a service</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ title, desc, Icon, slug, href }) => {
            const link = href ?? (slug && bySlug.has(slug) ? `/guides/${slug}` : null);
            const inner = (<>
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${link ? "bg-blue-50 text-blue-700" : "bg-slate-100 text-slate-500"}`}><Icon size={22} /></span>
              <span className="min-w-0 flex-1"><span className="block font-bold text-slate-900">{title}</span><span className="mt-0.5 block text-sm text-slate-600">{desc}</span></span>
              {link ? <ArrowRight size={18} className="shrink-0 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-blue-700" /> : <span className="shrink-0 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600">Coming soon</span>}
            </>);
            return link
              ? <Link key={title} href={link} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition hover:border-blue-300 hover:shadow-lg">{inner}</Link>
              : <div key={title} className="flex items-center gap-4 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-5">{inner}</div>;
          })}
        </div>

        {guides.length > 0 && (
          <>
            <h2 className="mt-14 text-2xl font-extrabold text-navy-900">Service guides</h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{guides.map((a) => <ArticleCard key={a._id} a={a} />)}</div>
          </>
        )}
      </div>
    </>
  );
}
