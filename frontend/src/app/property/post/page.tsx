import { redirect } from "next/navigation";
import type { Metadata } from "next";
import PostPropertyForm from "@/components/forms/PostPropertyForm";
import { getSession } from "@/lib/auth";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Post a Property", robots: { index: false } };

export default async function PostPage() {
  const s = await getSession();
  if (!s) redirect("/login?next=/property/post");
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold tracking-tight text-navy-900">Post a property</h1>
      <p className="mb-6 mt-2 text-slate-600">Tell us about your property. Our team reviews every listing before it goes live.</p>
      <PostPropertyForm defaultName={s.name ?? ""} />
    </div>
  );
}
