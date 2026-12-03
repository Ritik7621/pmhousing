import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { CONTACT_EMAIL, DISCLAIMER_TEXT } from "@/lib/constants";
import { Notice } from "@/components/ui/States";

const P: Record<string, { title: string; body: string[] }> = {
  "privacy-policy": { title: "Privacy Policy", body: [
    "This is a template. Have it reviewed by a qualified lawyer before launching publicly.",
    "What we collect: your email address only if you subscribe to the newsletter (with your consent). Data typed into the eligibility checker is used to show results and is not stored.",
    "We do not ask for Aadhaar, PAN, bank account or other sensitive identity numbers.",
    "We will ask for your explicit consent before sharing any loan or property enquiry with a partner.",
    `You can ask us to delete your data at any time by emailing ${CONTACT_EMAIL}.`] },
  terms: { title: "Terms & Conditions", body: [
    "This is a template. Have it reviewed by a qualified lawyer before launching publicly.",
    "PMHousing provides general information only. Use of this site is at your own risk. Eligibility results are informational, not an approval or guarantee.",
    "We may change content and these terms at any time."] },
  disclaimer: { title: "Disclaimer", body: [
    DISCLAIMER_TEXT,
    "We make reasonable efforts to keep content accurate but government rules change. Always confirm details on the official source before acting.",
    "Sponsored content and affiliate links, if any, will be clearly labelled."] },
  "correction-policy": { title: "Correction Policy", body: [
    `If you find an error, email ${CONTACT_EMAIL} with the page link and the correct information from an official source.`,
    "We review corrections promptly and update the 'last verified' date when content is re-checked."] },
};

export function generateStaticParams() { return Object.keys(P).map((page) => ({ page })); }
export function generateMetadata({ params }: { params: { page: string } }): Metadata { return { title: P[params.page]?.title ?? "Page" }; }

export default function LegalPage({ params }: { params: { page: string } }) {
  const p = P[params.page];
  if (!p) notFound();
  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-3xl font-extrabold text-navy-900">{p.title}</h1>
      <div className="prose-pm mt-6">{p.body.map((t, i) => <p key={i}>{t}</p>)}</div>
      <Notice>PMHousing is not a government website.</Notice>
    </div>
  );
}
