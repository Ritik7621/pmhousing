import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Building2, MapPin, BedDouble, Ruler, ShieldCheck } from "lucide-react";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { Pill } from "@/components/ui/Badge";
import { Notice } from "@/components/ui/States";
import { getProperty } from "@/services/property";
import { priceLabel } from "@/lib/format";
import { sellDocLabel } from "@/lib/sellDocs";

export const dynamic = "force-dynamic";
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const p = await getProperty(params.slug);
  return p ? { title: p.title, description: `${p.title} in ${p.city}. ${priceLabel(p.price, p.purpose)}.` } : { title: "Property not found" };
}

export default async function PropertyDetail({ params }: { params: { slug: string } }) {
  const p = await getProperty(params.slug);
  if (!p) notFound();
  const facts: [string, string][] = [["Type", p.type], ["Purpose", p.purpose === "buy" ? "For sale" : "For rent"], ["City", p.city], ["Locality", p.locality || "Not given"], ["BHK", p.bhk > 0 ? String(p.bhk) : "Not applicable"], ["Area", p.areaSqft ? `${p.areaSqft} sq ft` : "Not given"], ["RERA number", p.reraNumber || "Not provided"], ["Listed by", `${p.ownerName || "Owner"} (${p.ownerType})`]];
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / <Link href="/property" className="hover:underline">Property</Link> / <span className="text-slate-700">{p.title}</span></nav>
      <div className="mt-5 grid gap-8 lg:grid-cols-[1fr_22rem]">
        <div>
          <div className="relative grid h-64 place-items-center overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-blue-700 sm:h-80">
            <Building2 size={140} className="text-white/15" />
            <span className="absolute left-5 top-5 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900">{p.purpose === "buy" ? "For Sale" : "For Rent"}</span>
            {p.dataStatus === "demo" && <span className="absolute right-5 top-5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">Demo listing</span>}
          </div>
          <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-navy-900">{p.title}</h1>
          <p className="mt-2 flex items-center gap-1.5 text-slate-600"><MapPin size={16} />{[p.locality, p.city, p.state].filter(Boolean).join(", ")}</p>
          <p className="mt-3 text-3xl font-extrabold text-blue-700">{priceLabel(p.price, p.purpose)}</p>
          <div className="mt-3 flex flex-wrap gap-2">{p.bhk > 0 && <Pill tone="slate"><BedDouble size={13} className="mr-1" />{p.bhk} BHK</Pill>}{p.areaSqft && <Pill tone="slate"><Ruler size={13} className="mr-1" />{p.areaSqft} sq ft</Pill>}{p.reraNumber ? <Pill tone="green"><ShieldCheck size={13} className="mr-1" />RERA: {p.reraNumber}</Pill> : <Pill tone="slate">RERA not provided</Pill>}</div>
          {p.dataStatus === "demo" && <div className="mt-5"><Notice>This is a demo listing with sample data. It is not a real property.</Notice></div>}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-navy-900">About this property</h2><p className="mt-2 whitespace-pre-line text-[15px] leading-relaxed text-slate-700">{p.description || "No description given."}</p></section>
          <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-navy-900">Details</h2>
            <dl className="mt-3 grid gap-x-6 gap-y-3 text-sm sm:grid-cols-2">{facts.map(([k, v]) => <div key={k} className="flex justify-between gap-3 border-b border-slate-100 pb-2"><dt className="text-slate-500">{k}</dt><dd className="text-right font-semibold capitalize text-slate-900">{v}</dd></div>)}</dl></section>
          {p.amenities?.length > 0 && <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-navy-900">Amenities</h2><ul className="mt-3 flex flex-wrap gap-2">{p.amenities.map((a: string) => <li key={a} className="rounded-full bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">{a}</li>)}</ul></section>}
          {p.documents?.length > 0 && <section className="mt-5 rounded-2xl border border-slate-200 bg-white p-6"><h2 className="font-bold text-navy-900">Papers the seller says they have</h2><ul className="mt-3 flex flex-wrap gap-2">{p.documents.map((d: string) => <li key={d} className="rounded-full bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-800">{sellDocLabel(d)}</li>)}</ul><p className="mt-3 text-xs text-slate-500">This is what the seller told us. PMHousing has not checked these papers. Ask to see the originals and have a lawyer check them before you pay.</p></section>}
          <p className="mt-5 rounded-xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">PMHousing does not guarantee this listing. Verify RERA registration, ownership papers and price yourself before you pay anyone.</p>
        </div>
        <aside className="lg:sticky lg:top-24 lg:self-start"><div className="rounded-2xl border border-slate-200 bg-white p-5"><h2 className="mb-4 font-bold text-navy-900">Contact owner / agent</h2><EnquiryForm slug={p.slug} /></div></aside>
      </div>
    </div>
  );
}
