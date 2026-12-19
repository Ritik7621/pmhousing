import type { MetadataRoute } from "next";
import { BACKEND_URL } from "@/lib/api";
import { SITE_URL } from "@/lib/constants";

export const dynamic = "force-dynamic";

type Slugs = { slug: string; updatedAt?: string }[];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const fixed = ["", "/schemes", "/eligibility", "/guides", "/updates", "/services", "/property", "/property/sell", "/maharashtra", "/services/birth-certificate", "/services/income-certificate", "/services/residence-certificate", "/services/caste-certificate", "/loans", "/housing/home-loan-emi-calculator", "/about", "/contact", "/privacy-policy", "/terms", "/disclaimer", "/correction-policy"]
    .map((p) => ({ url: `${SITE_URL}${p}` }));
  try {
    const r = await fetch(`${BACKEND_URL}/api/sitemap`, { cache: "no-store" });
    if (!r.ok) return fixed;
    const d: { schemes: Slugs; articles: Slugs; properties: Slugs } = await r.json();
    const row = (base: string) => (x: { slug: string; updatedAt?: string }) => ({ url: `${SITE_URL}${base}/${x.slug}`, lastModified: x.updatedAt });
    return [...fixed, ...d.schemes.map(row("/schemes")), ...d.articles.map(row("/guides")), ...d.properties.map(row("/property"))];
  } catch { return fixed; }
}
