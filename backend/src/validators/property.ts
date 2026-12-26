import { z } from "zod";

// Paper keys a seller can tick on the post form (labels live in frontend/src/lib/sellDocs.ts)
export const SELL_DOC_KEYS = ["sale-deed", "encumbrance-certificate", "property-tax-receipt", "utility-bills", "society-noc", "occupancy-certificate", "building-plan", "mutation-records", "loan-noc", "owner-id"];
export const parseDocs = (v?: string) => [...new Set((v ?? "").split(",").map((x) => x.trim()).filter((x) => SELL_DOC_KEYS.includes(x)))];
export const parseList = (v?: string) => (v ?? "").split(",").map((x) => x.trim()).filter(Boolean);

const num = (min: number, max: number) => z.coerce.number().min(min).max(max);

// Fields of a property listing. Used by the public "post a property" form and by the admin panel.
export const propertyInput = z.object({
  title: z.string().trim().min(8, "Title should be at least 8 characters").max(120),
  purpose: z.enum(["buy", "rent"]),
  type: z.enum(["apartment", "house", "villa", "plot", "commercial"]),
  city: z.string().trim().min(2).max(60), locality: z.string().trim().max(80).optional(), state: z.string().trim().max(60).optional(),
  price: num(1, 1e11), bhk: num(0, 20).default(0),
  areaSqft: z.preprocess((v) => (v === "" || v == null ? undefined : v), num(1, 1e7).optional()),
  description: z.string().trim().max(2000).optional(),
  amenities: z.string().trim().max(300).optional(),
  documents: z.string().max(400).optional(),
  ownerName: z.string().trim().min(2).max(80), ownerType: z.enum(["owner", "agent", "builder"]),
  reraNumber: z.string().trim().max(60).optional(),
});

export const adminPropertyInput = propertyInput.extend({ status: z.enum(["pending", "approved", "rejected"]).default("approved") });
