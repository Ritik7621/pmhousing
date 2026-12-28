import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, ClipboardCheck, ArrowRight } from "lucide-react";
import { DataBadge, Pill } from "@/components/ui/Badge";
import { JsonLd, Notice } from "@/components/ui/States";
import { getScheme } from "@/services/data";
import { catStyle } from "@/lib/categories";
import SchemeImage from "@/components/SchemeImage";
import { fmtDate } from "@/lib/format";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const s = await getScheme(params.slug);
  if (!s) return { title: "Scheme not found" };
  return { title: s.seoTitle || s.name, description: s.seoDescription || s.shortDescription, openGraph: { title: s.name, description: s.shortDescription, url: `${SITE_URL}/schemes/${s.slug}` } };
}

const toc: [string, string][] = [["overview", "Quick overview"], ["purpose", "Purpose"], ["benefits", "Benefits"], ["eligibility", "Eligibility"], ["income", "Income requirements"], ["restrictions", "Restrictions"], ["documents", "Required documents"], ["apply", "How to apply"], ["dates", "Dates & status"], ["faqs", "FAQs"], ["source", "Official source"], ["related", "Related schemes & guides"]];

const Section = ({ id, title, children }: { id: string; title: string; children: React.ReactNode }) => (
  <section id={id} className="scroll-mt-32 rounded-2xl border border-slate-200 bg-white p-6">
    <h2 className="text-lg font-bold text-navy-900">{title}</h2>
    <div className="mt-3 text-[15px] leading-relaxed text-slate-700">{children}</div>
  </section>
);
const List = ({ items }: { items?: string[] }) => items?.length ? <ul className="list-disc space-y-1.5 pl-5">{items.map((i, k) => <li key={k}>{i}</li>)}</ul> : <p className="text-slate-500">Not available yet.</p>;
const Text = ({ t }: { t?: string }) => <p className={t ? "" : "text-slate-500"}>{t || "Not available yet."}</p>;
const statusTone: Record<string, string> = { open: "bg-emerald-50 text-emerald-800", closed: "bg-red-50 text-red-700", ongoing: "bg-blue-50 text-blue-800", unknown: "bg-slate-100 text-slate-700" };

export default async function SchemePage({ params }: { params: { slug: string } }) {
  const s = await getScheme(params.slug);
  if (!s) notFound();
  const c = catStyle(s.category?.slug);
  const stateText = s.states?.length ? s.states.map((x: any) => x.name).join(", ") : "All India";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8">
      {s.faqs?.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map((f: any) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />}
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/schemes" className="hover:underline">Schemes</Link> / <span className="text-slate-700">{s.name}</span></nav>

      <header className="mt-4 flex items-start gap-4">
        <span className={`hidden h-14 w-14 shrink-0 place-items-center rounded-2xl sm:grid ${c.bg} ${c.fg}`}><c.Icon size={28} /></span>
        <div>
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-4xl">{s.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2"><Pill>{s.category?.name}</Pill><Pill tone={s.level === "central" ? "slate" : "green"}>{s.level === "central" ? "Central" : "State"}</Pill><DataBadge status={s.dataStatus} verifiedAt={s.lastVerifiedAt} /></div>
        </div>
      </header>
      <SchemeImage slug={s.slug} src={s.imageUrl} className="mt-5 aspect-[16/6] w-full rounded-2xl" />
      {s.dataStatus !== "verified" && <div className="mt-5"><Notice>This page contains demo content and has not been verified. Do not rely on it. Check the official source.</Notice></div>}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:hidden">
        <a href={s.officialSourceUrl} target="_blank" rel="noopener noreferrer" className="btn-primary">Official source <ExternalLink size={16} /></a>
        <Link href="/eligibility" className="btn-green">Check Eligibility</Link>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_21rem]">
        <div className="space-y-5">
          <Section id="overview" title="Quick Overview"><p>{s.shortDescription}</p></Section>
          <Section id="purpose" title="Scheme Purpose"><Text t={s.purpose} /></Section>
          <Section id="benefits" title="Benefits"><List items={s.benefits} /></Section>
          <Section id="eligibility" title="Eligibility Criteria"><Text t={s.eligibilityOverview} /></Section>
          <Section id="income" title="Income Requirements"><Text t={s.incomeRequirements} /></Section>
          <Section id="restrictions" title="State or Category Restrictions"><Text t={s.restrictions} /><p className="mt-2">Applicable in: <strong>{stateText}</strong></p></Section>
          <Section id="documents" title="Required Documents"><List items={s.requiredDocuments} /></Section>
          <Section id="apply" title="How to Apply">{s.howToApply?.length ? <ol className="space-y-3">{s.howToApply.map((h: string, i: number) => <li key={i} className="flex gap-3"><span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-700 text-xs font-bold text-white">{i + 1}</span><span className="pt-0.5">{h}</span></li>)}</ol> : <Text />}</Section>
          <Section id="dates" title="Application Dates & Status"><p>Status: <span className={`rounded-full px-2.5 py-1 text-xs font-bold capitalize ${statusTone[s.applicationStatus] ?? statusTone.unknown}`}>{s.applicationStatus}</span></p><div className="mt-2"><Text t={s.applicationDates} /></div></Section>
          <Section id="faqs" title="FAQs">{s.faqs?.length ? s.faqs.map((f: any, i: number) => <details key={i} className="group border-b border-slate-100 py-3 last:border-0"><summary className="cursor-pointer font-semibold text-slate-900">{f.question}</summary><p className="mt-2 text-slate-600">{f.answer}</p></details>) : <Text />}</Section>
          <Section id="source" title="Official Government Source"><a href={s.officialSourceUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 break-all font-semibold text-blue-700 hover:underline">{s.officialSourceUrl} <ExternalLink size={14} className="shrink-0" /></a></Section>
          <Section id="related" title="Related Schemes & Guides">
            {s.relatedSchemes?.length ? <ul className="list-disc pl-5">{s.relatedSchemes.map((r: any) => <li key={r._id}><Link className="text-blue-700 hover:underline" href={`/schemes/${r.slug}`}>{r.name}</Link></li>)}</ul> : <p className="text-slate-500">No related schemes yet.</p>}
            <p className="mt-3"><Link className="font-semibold text-blue-700 hover:underline" href="/guides">Browse all guides</Link></p>
          </Section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-32 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-navy-900">At a glance</h2>
            <dl className="mt-3 space-y-3 text-sm">
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Level</dt><dd className="font-semibold">{s.level === "central" ? "Central" : "State"}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Applicable in</dt><dd className="text-right font-semibold">{stateText}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Status</dt><dd className="font-semibold capitalize">{s.applicationStatus}</dd></div>
              <div className="flex justify-between gap-3"><dt className="text-slate-500">Last verified</dt><dd className="font-semibold">{fmtDate(s.lastVerifiedAt)}</dd></div>
            </dl>
            <a href={s.officialSourceUrl} target="_blank" rel="noopener noreferrer" className="btn-primary mt-5 w-full">Open official source <ExternalLink size={16} /></a>
          </div>
          <div className="rounded-2xl bg-navy-900 p-5 text-white">
            <ClipboardCheck className="text-emerald-400" size={26} />
            <h2 className="mt-2 font-bold">Do you qualify?</h2>
            <p className="mt-1 text-sm text-blue-100">See whether this and other schemes may match your details.</p>
            <Link href="/eligibility" className="btn-green mt-4 w-full">Check Eligibility <ArrowRight size={16} /></Link>
          </div>
          <nav className="hidden rounded-2xl border border-slate-200 bg-white p-5 lg:block" aria-label="On this page">
            <h2 className="font-bold text-navy-900">On this page</h2>
            <ul className="mt-3 space-y-1.5 text-sm">{toc.map(([id, t]) => <li key={id}><a href={`#${id}`} className="text-slate-600 hover:text-blue-700">{t}</a></li>)}</ul>
          </nav>
        </aside>
      </div>
    </div>
  );
}
