import { redirect } from "next/navigation";
import type { Metadata } from "next";
import PostPropertyForm from "@/components/forms/PostPropertyForm";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Post a Property", robots: { index: false } };

export default async function PostPage({ searchParams }: { searchParams: { for?: string } }) {
  const forSale = searchParams.for === "sale";
  const s = await getSession();
  if (!s) redirect(`/login?next=${encodeURIComponent(forSale ? "/property/post?for=sale" : "/property/post")}`);
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy-900">{forSale ? "Sell your property" : "Post a property"}</h1>
      <p className="mb-6 mt-2 text-slate-600">Tell us about your property. Our team reviews every listing before it goes live.{forSale && <> Not sure which papers you need? See the <a href="/property/sell#documents" className="font-semibold text-blue-700 underline">documents checklist</a>.</>}</p>
      <PostPropertyForm defaultName={s.name ?? ""} defaultPurpose={searchParams.for === "rent" ? "rent" : "buy"} />
    </div>
  );
}
