export const SITE_NAME = "PMHousing";
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "contact@pmhousing.com";
export const DISCLAIMER_TEXT =
  "PMHousing is an independent informational platform. It is not affiliated with, endorsed by, or operated by the Government of India or any government department.";

export const ARTICLE_CATEGORIES = [
  { slug: "government-schemes", label: "Government Schemes" },
  { slug: "housing", label: "Housing" },
  { slug: "farmers", label: "Farmers" },
  { slug: "women-family", label: "Women & Family" },
  { slug: "students", label: "Students" },
  { slug: "healthcare", label: "Healthcare" },
  { slug: "jobs-skills", label: "Jobs & Skills" },
  { slug: "citizen-services", label: "Documents & Citizen Services" },
  { slug: "financial-guides", label: "Financial Guides" },
  { slug: "latest-updates", label: "Latest Updates" },
];
export const categoryLabel = (slug?: string) =>
  ARTICLE_CATEGORIES.find((c) => c.slug === slug)?.label ?? slug ?? "";

export const INCOME_CATEGORIES = ["general", "obc", "sc", "st", "ews"];
export const OCCUPATIONS = ["farmer", "salaried", "self-employed", "student", "unemployed", "daily-wage", "homemaker", "other"];
