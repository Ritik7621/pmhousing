// Property listings: public reads (/api/properties), post a listing + send enquiry (/api/property)
import { Router } from "express";
import { z } from "zod";
import { connectDB, Property, PropertyEnquiry, User } from "@pmhousing/database";
import { getSession } from "../middleware/auth";
import { clientIp, rateLimit } from "../middleware/rateLimit";
import { slugify } from "../utils/format";
import { parseDocs, parseList, propertyInput } from "../validators/property";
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

propertyRouter.post("/", async (req, res) => {
  const s = await getSession(req);
  if (!s) return res.status(401).json({ error: "Please log in to post a property." });
  if (!rateLimit(`post:${s.id}`, 10, 60 * 60_000)) return res.status(429).json({ error: "Too many posts. Please try again later." });
  await connectDB();
  if (await User.exists({ _id: s.id, disabled: true })) return res.status(403).json({ error: "This account has been disabled. Please contact support." });
  const p = propertyInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` });
  try {
    await connectDB();
    const d = p.data;
    await Property.create({ ...d, amenities: parseList(d.amenities), documents: parseDocs(d.documents), slug: `${slugify(d.title)}-${Math.random().toString(36).slice(2, 7)}`, owner: s.id, status: "pending", dataStatus: "user" });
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
