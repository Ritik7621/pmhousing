import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Baby, Banknote, MapPin, Users, ExternalLink, ShieldAlert, Clock, CalendarCheck, Lightbulb, type LucideIcon } from "lucide-react";
import DocChecklist from "@/components/DocChecklist";
import StatePortalPicker from "@/components/StatePortalPicker";
import { CERTS, LINKS_CHECKED, getCert } from "@/lib/certificates";

const ICONS: Record<string, LucideIcon> = { baby: Baby, banknote: Banknote, mappin: MapPin, users: Users };

export function generateStaticParams() { return CERTS.map((c) => ({ slug: c.slug })); }

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = getCert(params.slug);
  return c
    ? { title: `${c.title}: documents required and official link`, description: `${c.short}. Documents required, steps to apply and the official government portal link.` }
    : { title: "Service not found" };
}

export default function CertificatePage({ params }: { params: { slug: string } }) {
  const c = getCert(params.slug);
  if (!c) notFound();
  const Icon = ICONS[c.icon];
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-7xl px-4 py-10">
          <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/services" className="hover:underline">Citizen Services</Link> / <span className="text-slate-700">{c.title}</span></nav>
          <div className="mt-4 flex items-start gap-4">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-blue-700 text-white"><Icon size={28} /></span>
            <div>
              <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">{c.title}</h1>
              <p className="mt-2 max-w-2xl text-lg text-slate-600">{c.intro}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0 space-y-10">
          <div className="flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            <ShieldAlert size={20} className="mt-0.5 shrink-0" />
            <p><strong>Stay safe:</strong> apply only on the official government website (ending in .gov.in or .nic.in). We never ask for your Aadhaar, PAN or OTP, and you should not pay agents extra for a service that has an official fee.</p>
          </div>

          <section>
            <h2 className="text-2xl font-extrabold text-navy-900">Documents required</h2>
            <p className="mt-1 text-slate-600">Exact papers differ by state, so use this as a checklist and confirm on your state portal.</p>
            <div className="mt-4"><DocChecklist groups={c.groups} /></div>
          </section>

          <section>
            <h2 className="text-2xl font-extrabold text-navy-900">How to apply</h2>
            <ol className="mt-4 space-y-3">
              {c.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-blue-700 text-sm font-bold text-white">{i + 1}</span>
                  <p className="pt-0.5 text-[15px] leading-relaxed text-slate-700">{s}</p>
                </li>
              ))}
            </ol>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="flex items-center gap-2 font-bold text-navy-900"><Clock size={18} className="text-blue-700" />Time and fee</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{c.timeAndFee}</p></div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="flex items-center gap-2 font-bold text-navy-900"><CalendarCheck size={18} className="text-blue-700" />Validity</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{c.validity}</p></div>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-navy-900">Who issues it</h3><p className="mt-2 text-sm leading-relaxed text-slate-700">{c.issuedBy}</p></div>
            <div className="rounded-2xl border border-slate-200 bg-white p-5"><h3 className="font-bold text-navy-900">Where you need it</h3><ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-700">{c.usedFor.map((u) => <li key={u}>{u}</li>)}</ul></div>
          </section>

          <section className="rounded-2xl bg-slate-50 p-6">
            <h3 className="flex items-center gap-2 font-bold text-navy-900"><Lightbulb size={18} className="text-amber-500" />Good to know</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-[15px] leading-relaxed text-slate-700">{c.tips.map((t) => <li key={t}>{t}</li>)}</ul>
          </section>

          <p className="text-xs leading-relaxed text-slate-500">PMHousing is not a government website and does not issue certificates. Portal links were checked in {LINKS_CHECKED}; government sites change, so if a link does not open, search for the portal name and use only the .gov.in or .nic.in result. Rules, fees and documents can change at any time. Always confirm on the official portal.</p>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <h2 className="font-bold text-navy-900">Apply on the official website</h2>
            {c.statePicker && <div className="mt-4"><StatePortalPicker /></div>}
            {c.links.length > 0 && (
              <div className={`${c.statePicker ? "mt-5 border-t border-slate-100 pt-5" : "mt-4"} space-y-3`}>
                {c.links.map((l) => (
                  <div key={l.url}>
                    <a href={l.url} target="_blank" rel="noopener noreferrer" className="btn-primary w-full">{l.label} <ExternalLink size={16} /></a>
                    {l.note && <p className="mt-1.5 text-xs text-slate-500">{l.note}</p>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <Link href="/services" className="btn-ghost mt-4 w-full">All citizen services</Link>
        </aside>
      </div>
    </>
  );
}
