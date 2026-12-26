export const SITE_NAME = "PMHousing";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@pmhousing.com";
// Shown in the footer. Replace with your real details (or set NEXT_PUBLIC_SUPPORT_PHONE / NEXT_PUBLIC_SUPPORT_EMAIL).
export const SUPPORT_PHONE = process.env.NEXT_PUBLIC_SUPPORT_PHONE ?? "+91 98765 43210";
export const SUPPORT_PHONE_HREF = `tel:${SUPPORT_PHONE.replace(/[^\d+]/g, "")}`;
export const SUPPORT_EMAIL = process.env.NEXT_PUBLIC_SUPPORT_EMAIL ?? "support@yourdomain.com";
export const DISCLAIMER_TEXT =
  "PMHousing is an independent informational platform. It is not affiliated with, endorsed by, or operated by the Government of India or any government department.";

export const ARTICLE_CATEGORIES = [
  { slug: "housing", label: "Housing & Property" },
  { slug: "financial-guides", label: "Home Loans" },
];
export const categoryLabel = (slug?: string) =>
  ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug ?? "";

export const INCOME_CATEGORIES = ["general", "obc", "sc", "st", "ews"];
