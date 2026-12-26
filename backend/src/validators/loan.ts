import { z } from "zod";

const lines = z.array(z.string().trim().max(300)).default([]);
const text = (max: number) => z.string().trim().max(max).optional();

export const LOAN_TYPES = ["home-loan", "plot-loan", "construction-loan", "home-improvement", "balance-transfer", "subsidy", "other"] as const;

export const loanInput = z.object({
  name: z.string().trim().min(3).max(150),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and hyphens only"),
  provider: z.string().trim().min(2).max(120),
  loanType: z.enum(LOAN_TYPES).default("home-loan"),
  summary: z.string().trim().min(10).max(400),
  interestRate: text(200), maxAmount: text(200), tenure: text(200), processingFee: text(200),
  eligibility: text(1500),
  features: lines, requiredDocuments: lines,
  officialUrl: z.string().trim().url().optional().or(z.literal("")),
  lastVerifiedAt: z.string().optional().nullable(),
  published: z.boolean().default(false),
});
