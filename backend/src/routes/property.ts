// Property listings: public reads (/api/properties), post a listing + send enquiry (/api/property)
import { Router } from "express";
import { z } from "zod";
import { connectDB, Property, PropertyEnquiry } from "@pmhousing/database";
import { getSession } from "../middleware/auth";
import { clientIp, rateLimit } from "../middleware/rateLimit";
import { slugify } from "../utils/format";
import { featuredProperties, getProperty, listProperties } from "../services/property";

export const propertiesRouter = Router(); // GET  /api/properties...
export const propertyRouter = Router();   // POST /api/property...
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);

propertiesRouter.get("/", async (req, res) => {
  const q = req.query;
  res.json(await listProperties({
    q: str(q.q), purpose: str(q.purpose), type: str(q.type), bhk: str(q.bhk), min: str(q.min), max: str(q.max),
    page: q.page ? Number(q.page) : undefined, perPage: q.perPage ? Number(q.perPage) : undefined,
  }));
});
propertiesRouter.get("/featured", async (req, res) => { res.json(await featuredProperties(Number(req.query.n) || 3)); });
propertiesRouter.get("/:slug", async (req, res) => {
  const p = await getProperty(req.params.slug);
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json(p);
});

// Paper keys a seller can tick on the post form (labels live in frontend/src/lib/sellDocs.ts)
const SELL_DOC_KEYS = ["sale-deed", "encumbrance-certificate", "property-tax-receipt", "utility-bills", "society-noc", "occupancy-certificate", "building-plan", "mutation-records", "loan-noc", "owner-id"];
const parseDocs = (v?: string) => [...new Set((v ?? "").split(",").map((x) => x.trim()).filter((x) => SELL_DOC_KEYS.includes(x)))];

const num = (min: number, max: number) => z.coerce.number().min(min).max(max);
const postSchema = z.object({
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

propertyRouter.post("/", async (req, res) => {
  const s = await getSession(req);
  if (!s) return res.status(401).json({ error: "Please log in to post a property." });
  if (!rateLimit(`post:${s.id}`, 10, 60 * 60_000)) return res.status(429).json({ error: "Too many posts. Please try again later." });
  const p = postSchema.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` });
  try {
    await connectDB();
    const d = p.data;
    await Property.create({ ...d, amenities: (d.amenities ?? "").split(",").map((x) => x.trim()).filter(Boolean), documents: parseDocs(d.documents), slug: `${slugify(d.title)}-${Math.random().toString(36).slice(2, 7)}`, owner: s.id, status: "pending", dataStatus: "user" });
    res.json({ ok: true });
  } catch { res.status(500).json({ error: "Could not save your property right now." }); }
});

const enquirySchema = z.object({
  slug: z.string().min(1).max(200),
  name: z.string().trim().min(2, "Please enter your name").max(80),
  email: z.string().trim().email("Please enter a valid email").max(120),
  phone: z.string().trim().max(15).regex(/^[0-9+\-\s]*$/, "Phone can have numbers only").optional(),
  message: z.string().trim().min(10, "Please write at least 10 characters").max(1000),
  consent: z.literal(true, { errorMap: () => ({ message: "Please tick the consent box" }) }),
});

propertyRouter.post("/enquiry", async (req, res) => {
  if (!rateLimit(`enq:${clientIp(req)}`, 5, 10 * 60_000)) return res.status(429).json({ error: "Too many enquiries. Please try again later." });
  const body = req.body;
  if (!body || typeof body !== "object") return res.status(400).json({ error: "Invalid request." });
  if (typeof body.website === "string" && body.website) return res.json({ ok: true });
  const p = enquirySchema.safeParse(body);
  if (!p.success) return res.status(400).json({ error: p.error.issues[0].message });
  try {
    await connectDB();
    const prop = await Property.findOne({ slug: p.data.slug, status: "approved" }, "_id").lean<any>();
    if (!prop) return res.status(404).json({ error: "This property is not available." });
    await PropertyEnquiry.create({ property: prop._id, name: p.data.name, email: p.data.email, phone: p.data.phone || undefined, message: p.data.message, consent: true });
    res.json({ ok: true });
  } catch { res.status(500).json({ error: "Could not send your enquiry right now. Please try again." }); }
});
