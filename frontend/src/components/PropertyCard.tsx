import Link from "next/link";
import { Building2, Home, Trees, Store, MapPin, BedDouble, Ruler } from "lucide-react";
import { Pill } from "./ui/Badge";
import { priceLabel } from "@/lib/format";

const typeIcon: Record<string, any> = { apartment: Building2, house: Home, villa: Home, plot: Trees, commercial: Store };

export default function PropertyCard({ p }: { p: any }) {
  const I = typeIcon[p.type] ?? Building2;
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition hover:border-blue-300 hover:shadow-lg">
      <div className="relative h-40 overflow-hidden bg-gradient-to-br from-navy-800 to-blue-700">
        <I size={110} className="absolute -bottom-6 -right-4 text-white/10" />
        <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-navy-900">{p.purpose === "buy" ? "For Sale" : "For Rent"}</span>
        {p.dataStatus === "demo" && <span className="absolute right-4 top-4 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900">Demo listing</span>}
        <p className="absolute bottom-4 left-4 text-2xl font-extrabold text-white">{priceLabel(p.price, p.purpose)}</p>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-bold leading-snug text-slate-900"><Link href={`/property/${p.slug}`} className="after:absolute after:inset-0 after:content-[''] group-hover:text-blue-700">{p.title}</Link></h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-sm text-slate-600"><MapPin size={15} className="shrink-0" />{[p.locality, p.city].filter(Boolean).join(", ")}</p>
        <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold text-slate-700">
          <Pill tone="slate"><span className="capitalize">{p.type}</span></Pill>
          {p.bhk > 0 && <Pill tone="slate"><BedDouble size={13} className="mr-1" />{p.bhk} BHK</Pill>}
          {p.areaSqft && <Pill tone="slate"><Ruler size={13} className="mr-1" />{p.areaSqft} sq ft</Pill>}
          {p.reraNumber && <Pill tone="green">RERA</Pill>}
        </div>
      </div>
    </article>
  );
}
