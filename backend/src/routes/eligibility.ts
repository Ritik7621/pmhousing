import { Router } from "express";
import { z } from "zod";
import { connectDB, Scheme, EligibilityRule } from "@pmhousing/database";
import { clientIp, rateLimit } from "../middleware/rateLimit";
import { evaluateScheme } from "../services/eligibility";

export const eligibilityRouter = Router();

const yn = z.string().optional().transform((v) => (v === "yes" ? true : v === "no" ? false : undefined));
const optNum = z.preprocess((v) => (v === "" || v == null ? undefined : v), z.coerce.number().min(0).optional());

const schema = z.object({
  age: z.coerce.number().int().min(0).max(120),
  state: z.string().min(1).max(60),
  city: z.string().max(80).optional(),
  income: z.coerce.number().min(0).max(1e10),
  incomePeriod: z.enum(["monthly", "annual"]),
  familySize: z.coerce.number().int().min(1).max(30),
  category: z.string().max(20).optional(),
  occupation: z.string().max(30).optional(),
  gender: z.string().max(20).optional(),
  firstTimeBuyer: yn, ownsHouse: yn,
  propertyValue: optNum,
  housingRequirement: z.string().max(30).optional(),
});

const ORDER = { "Potentially Eligible": 0, "More Information Required": 1, "Likely Not Eligible": 2 } as const;

eligibilityRouter.post("/", async (req, res) => {
  if (!rateLimit(`elig:${clientIp(req)}`, 30)) return res.status(429).json({ error: "Too many requests. Please wait a minute." });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: "Please check these fields: " + parsed.error.issues.map((i) => i.path.join(".")).join(", ") });
  const d = parsed.data;

  const input = {
    age: d.age, state: d.state, familySize: d.familySize,
    annualIncome: d.incomePeriod === "monthly" ? d.income * 12 : d.income,
    category: d.category || undefined, occupation: d.occupation || undefined,
    gender: d.gender && d.gender !== "prefer-not" ? d.gender : undefined,
    firstTimeBuyer: d.firstTimeBuyer, ownsHouse: d.ownsHouse,
    propertyValue: d.propertyValue as number | undefined, housingRequirement: d.housingRequirement || undefined,
  };

  await connectDB();
  const schemes = await Scheme.find({ published: true, dataStatus: "verified" }).populate("category", "name").populate("states", "slug").lean<any[]>();
  const rules = await EligibilityRule.find({ scheme: { $in: schemes.map((s) => s._id) } }).lean<any[]>();

  const results = schemes.map((s) => {
    const r = rules.filter((x) => String(x.scheme) === String(s._id));
    const ev = evaluateScheme(r, input, (s.states ?? []).map((x: any) => x.slug));
    return {
      slug: s.slug, name: s.name, category: s.category?.name, shortDescription: s.shortDescription,
      benefits: s.benefits ?? [], requiredDocuments: s.requiredDocuments ?? [], officialSourceUrl: s.officialSourceUrl,
      dataStatus: s.dataStatus, ...ev,
    };
  }).sort((a, b) => ORDER[a.status] - ORDER[b.status]);

  res.json({ results });
});
