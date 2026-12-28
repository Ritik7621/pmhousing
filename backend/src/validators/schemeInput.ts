import { z } from "zod";
import { normalizeRuleValue } from "../services/eligibility";

const lines = z.array(z.string().max(500)).default([]);

export const ruleInput = z.object({
  field: z.enum(["age", "annualIncome", "familySize", "category", "occupation", "gender", "firstTimeBuyer", "ownsHouse", "propertyValue", "housingRequirement"]),
  operator: z.enum(["eq", "neq", "lt", "lte", "gt", "gte", "between", "in", "notIn"]),
  value: z.string().min(1),
  required: z.boolean().default(true),
  label: z.string().min(3).max(200),
  sourceNote: z.string().max(300).optional(),
});

export const schemeInput = z.object({
  name: z.string().min(3).max(150),
  slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "Slug: lowercase letters, numbers and hyphens only"),
  shortDescription: z.string().min(5).max(300),
  category: z.string().min(1),
  level: z.enum(["central", "state"]),
  states: z.array(z.string()).default([]),
  purpose: z.string().max(3000).optional(),
  benefits: lines, requiredDocuments: lines, howToApply: lines,
  eligibilityOverview: z.string().max(1000).optional(),
  incomeRequirements: z.string().max(1000).optional(),
  restrictions: z.string().max(1000).optional(),
  applicationStatus: z.enum(["open", "closed", "ongoing", "unknown"]).default("unknown"),
  applicationDates: z.string().max(300).optional(),
  officialSourceUrl: z.string().url(),
  imageUrl: z.string().trim().max(500).refine((v) => v === "" || /^https?:\/\//.test(v) || v.startsWith("/"), "Use a full link (https://...) or a path that starts with /").optional(),
  dataStatus: z.enum(["demo", "verified"]),
  lastVerifiedAt: z.string().optional().nullable(),
  published: z.boolean().default(false),
  faqs: z.array(z.object({ question: z.string().max(300), answer: z.string().max(2000) })).default([]),
  rules: z.array(ruleInput).default([]),
}).refine((d) => d.dataStatus !== "verified" || !!d.lastVerifiedAt, { message: "Set a 'last verified' date before marking as verified", path: ["lastVerifiedAt"] });

export function buildRules(rules: z.infer<typeof ruleInput>[], schemeId: any) {
  return rules.map((r) => ({ ...r, scheme: schemeId, value: normalizeRuleValue(r.field, r.operator, r.value) }));
}
