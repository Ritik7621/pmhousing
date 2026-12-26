import Link from "next/link";
import type { Metadata } from "next";
import { BookOpenCheck, ClipboardCheck, ExternalLink, CalendarCheck, Tag, Flag, ShieldCheck, ArrowRight, XCircle, type LucideIcon } from "lucide-react";
import { DISCLAIMER_TEXT } from "@/lib/constants";

export const metadata: Metadata = { title: "About Us", description: "PMHousing is an independent platform that explains Maharashtra housing and home loan schemes, and how to buy, sell or rent a home, in simple language." };

const does: { Icon: LucideIcon; t: string; d: string }[] = [
  { Icon: BookOpenCheck, t: "Explain in plain language", d: "Housing schemes, home loans and property papers are written so that anyone can follow them, without legal or government jargon." },
  { Icon: ClipboardCheck, t: "Help you check eligibility", d: "Answer a few questions and see which housing and home loan schemes may match you. The result is information, not an approval." },
  { Icon: ExternalLink, t: "Point you to official sources", d: "Every scheme and guide links to the official government website, where you complete the real application." },
];
const trust: { Icon: LucideIcon; t: string; d: string }[] = [
  { Icon: ExternalLink, t: "Official source on every page", d: "We show where the information comes from so that you can check it yourself." },
  { Icon: CalendarCheck, t: "Last-verified dates", d: "Content shows when it was last checked against the official source." },
  { Icon: Tag, t: "Verified or demo, clearly labelled", d: "Each record is marked either Verified (with a date) or Demo. Demo content is sample text and should not be relied on." },
  { Icon: Flag, t: "Corrections are welcome", d: "If something is wrong, tell us. We fix it and update the verified date. See our Correction Policy." },
];
const isnt = ["A government website or a government office", "A place to apply for a scheme. You always apply on the official website", "A guarantee that you will get a benefit or an approval", "A collector of Aadhaar, PAN or bank details. We never ask for them"];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-navy-900 sm:text-5xl">An independent guide to Maharashtra housing schemes, home loans and property</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-600">PMHousing helps families in Maharashtra find housing and home loan schemes, check eligibility, and understand the rules and documents for buying, selling or renting a home, all in one place and in simple language.</p>
          <p className="mt-5 max-w-2xl rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">{DISCLAIMER_TEXT}</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <h2 className="text-2xl font-extrabold text-navy-900">What we do</h2>
        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {does.map(({ Icon, t, d }) => (
            <div key={t} className="rounded-2xl border border-slate-200 bg-white p-6">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-blue-50 text-blue-700"><Icon size={22} /></span>
              <h3 className="mt-4 font-bold text-slate-900">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-slate-50 py-14">
        <div className="mx-auto max-w-5xl px-4">
          <h2 className="text-2xl font-extrabold text-navy-900">How we keep information reliable</h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {trust.map(({ Icon, t, d }) => (
              <div key={t} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Icon size={20} /></span>
                <div><h3 className="font-bold text-slate-900">{t}</h3><p className="mt-1 text-sm leading-relaxed text-slate-600">{d}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 text-2xl font-extrabold text-navy-900"><ShieldCheck className="text-emerald-600" /> What PMHousing is not</h2>
            <ul className="mt-5 space-y-3">{isnt.map((x) => <li key={x} className="flex gap-2.5 text-slate-700"><XCircle size={20} className="mt-0.5 shrink-0 text-red-500" /><span>{x}</span></li>)}</ul>
          </div>
          <div className="rounded-3xl bg-navy-900 p-8 text-white">
            <h2 className="text-2xl font-extrabold">Start exploring</h2>
            <p className="mt-2 text-blue-100">Browse housing and loan schemes, check your eligibility or read a step-by-step guide.</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link href="/schemes" className="btn-green">Explore schemes <ArrowRight size={16} /></Link>
              <Link href="/contact" className="inline-flex items-center justify-center rounded-xl border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10">Contact us</Link>
            </div>
            <p className="mt-5 text-xs text-blue-200">Sponsored content and affiliate links, if any, will always be clearly labelled.</p>
          </div>
        </div>
      </section>
    </>
  );
}
