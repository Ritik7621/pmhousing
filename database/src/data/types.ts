// Shapes used by seed.ts and the data files in this folder.
// Rule = [field, operator, value, label, required?]  (see backend/src/services/eligibility.ts)
export type R = [string, string, any, string, boolean?];

export type S = {
  name: string; cat: string; level: "central" | "state"; state?: string;
  short: string; purpose: string; benefits: string[]; eligibility: string; income: string; restrictions: string;
  docs: string[]; steps: string[]; status: "open" | "closed" | "ongoing" | "unknown"; dates: string;
  faqs: [string, string][]; url: string; rules: R[]; note: string;
  verifiedOn?: string; // ISO date; defaults to the seed's VERIFIED_ON
};

export type G = {
  slug: string; title: string; category: string; kind: "guide" | "article"; status: "verified" | "editorial";
  excerpt: string; intro: string; who: string; docs: string[]; steps: string[]; body?: string; tips: string[];
  url: string; faqs: [string, string][]; tags: string[];
};
