import Link from "next/link";
import type { Metadata } from "next";
import { Mail, Flag, Handshake } from "lucide-react";
import ContactForm from "@/components/forms/ContactForm";
import { CONTACT_EMAIL } from "@/lib/constants";

export const metadata: Metadata = { title: "Contact Us", description: "Ask a question, report an error or write to PMHousing about partnerships." };

export default function ContactPage() {
  return (
    <>
      <section className="bg-[#f3f7ff]">
        <div className="mx-auto max-w-5xl px-4 py-12">
          <h1 className="text-3xl font-extrabold tracking-tight text-navy-900 sm:text-4xl">Contact Us</h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">Have a question, found a mistake, or want to work with us? Write to us and we will read your message.</p>
        </div>
      </section>
      <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 lg:grid-cols-[1fr_20rem]">
        <ContactForm email={CONTACT_EMAIL} />
        <aside className="space-y-4">
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-blue-50 text-blue-700"><Mail size={20} /></span>
            <h2 className="mt-3 font-bold text-navy-900">Email us</h2>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-1 block break-all text-sm font-semibold text-blue-700 hover:underline">{CONTACT_EMAIL}</a>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-emerald-700"><Flag size={20} /></span>
            <h2 className="mt-3 font-bold text-navy-900">Found an error?</h2>
            <p className="mt-1 text-sm text-slate-600">Choose “Report an error” in the form and send the page link with the correct information from an official source. Read our <Link href="/correction-policy" className="font-semibold text-blue-700 hover:underline">Correction Policy</Link>.</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-indigo-700"><Handshake size={20} /></span>
            <h2 className="mt-3 font-bold text-navy-900">Partnerships</h2>
            <p className="mt-1 text-sm text-slate-600">Banks, builders and organisations can write to us. Sponsored content is always clearly labelled on this site.</p>
          </div>
          <p className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">PMHousing is not a government office. We cannot check the status of your application or help with a government account. Please use the official website for that.</p>
        </aside>
      </div>
    </>
  );
}
