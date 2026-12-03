import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ExternalLink, ShieldAlert } from "lucide-react";
import { DataBadge, Pill } from "@/components/ui/Badge";
import { JsonLd, Notice } from "@/components/ui/States";
import ArticleCard from "@/components/ArticleCard";
import { getArticle, listArticles } from "@/services/data";
import { categoryLabel, SITE_URL } from "@/lib/constants";
import { fmtDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const a = await getArticle(params.slug);
  if (!a) return { title: "Guide not found" };
  return { title: a.seoTitle || a.title, description: a.seoDescription || a.excerpt, openGraph: { title: a.title, description: a.excerpt, url: `${SITE_URL}/guides/${a.slug}`, type: "article" } };
}
const H = ({ children }: { children: React.ReactNode }) => <h2 className="mb-2 mt-8 text-xl font-bold text-navy-900">{children}</h2>;

export default async function GuidePage({ params }: { params: { slug: string } }) {
  const a = await getArticle(params.slug);
  if (!a) notFound();
  const related = (await listArticles({ category: a.category, limit: 4 })).filter((x) => x.slug !== a.slug).slice(0, 3);
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <JsonLd data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, datePublished: a.publishedAt, dateModified: a.updatedAt, author: { "@type": "Organization", name: a.authorName } }} />
      {a.faqs?.length > 0 && <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: a.faqs.map((f: any) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })) }} />}
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/guides" className="hover:underline">Guides</Link> / <span className="text-slate-700">{a.title}</span></nav>
      <h1 className="mt-3 text-3xl font-extrabold text-navy-900">{a.title}</h1>
      <div className="mt-3 flex flex-wrap items-center gap-2"><Pill>{categoryLabel(a.category)}</Pill><DataBadge status={a.dataStatus} verifiedAt={a.lastVerifiedAt} /></div>
      <p className="mt-3 text-sm text-slate-500">By {a.authorName} · Published {fmtDate(a.publishedAt)} · Updated {fmtDate(a.updatedAt)} · Last verified {fmtDate(a.lastVerifiedAt)}</p>
      {a.dataStatus === "demo" && <div className="mt-4"><Notice>Demo content, not yet verified. Use the official link for the final process.</Notice></div>}
      {a.dataStatus === "editorial" && <div className="mt-4"><Notice>This is a general explainer written by PMHousing. It is not legal or financial advice. Details can differ for your case, so please check with the official source or a qualified professional.</Notice></div>}

      <article className="prose-pm mt-6">
        <H>What is this service?</H><p>{a.intro || a.excerpt}</p>
        {a.whoCanUse && <><H>Who can use it?</H><p>{a.whoCanUse}</p></>}
        {a.requiredDocuments?.length > 0 && <><H>Required documents</H><ul className="list-disc space-y-1 pl-5 text-slate-700">{a.requiredDocuments.map((d: string) => <li key={d}>{d}</li>)}</ul></>}
        {a.steps?.length > 0 && <><H>Step-by-step process</H><ol className="list-decimal space-y-1 pl-5 text-slate-700">{a.steps.map((d: string) => <li key={d}>{d}</li>)}</ol></>}
        {a.body && a.body.split(/\n\s*\n/).map((p: string, i: number) => <p key={i}>{p}</p>)}
        {a.officialUrl && <><H>Official website</H><a href={a.officialUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 font-semibold text-blue-700 hover:underline">{a.officialUrl} <ExternalLink size={14} /></a></>}
        {a.safetyTips?.length > 0 && <div className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-5"><h2 className="flex items-center gap-2 font-bold text-amber-900"><ShieldAlert size={18} /> Important safety tips</h2><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-amber-900">{a.safetyTips.map((d: string) => <li key={d}>{d}</li>)}</ul></div>}
        {a.faqs?.length > 0 && <><H>FAQs</H>{a.faqs.map((f: any) => <div key={f.question} className="mb-3"><p className="font-semibold text-slate-900">{f.question}</p><p>{f.answer}</p></div>)}</>}
      </article>

      {related.length > 0 && <section className="mt-12"><h2 className="mb-4 text-xl font-bold text-navy-900">Related guides</h2><div className="grid gap-5 sm:grid-cols-2">{related.map((r) => <ArticleCard key={r._id} a={r} />)}</div></section>}
    </div>
  );
}
