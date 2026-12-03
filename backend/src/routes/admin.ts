// Everything under /api/admin. Only the ONE admin account gets in (see middleware/auth.ts).
import { Router } from "express";
import { z } from "zod";
import {
  connectDB, isValidObjectId, Scheme, EligibilityRule, Article, Update, NewsletterSubscriber,
  ContactMessage, Property, PropertyEnquiry, AdminLog,
} from "@pmhousing/database";
import { requireAdmin } from "../middleware/auth";
import { escapeRegex, plain } from "../utils/format";
import { buildRules, schemeInput } from "../validators/schemeInput";
import { revalidateFrontend } from "../services/revalidate";

export const adminRouter = Router();
adminRouter.use(requireAdmin);
adminRouter.use(async (_req, _res, next) => { await connectDB(); next(); });
adminRouter.param("id", (_req, res, next, id) => (isValidObjectId(id) ? next() : res.status(400).json({ error: "Invalid id" })));

// ---------- Dashboard ----------
adminRouter.get("/dashboard", async (_req, res) => {
  const stale = new Date(Date.now() - 180 * 864e5);
  const [schemes, published, demo, staleCount, rules, articles, updates, subs, newMsgs, pendingProps, oldSample] = await Promise.all([
    Scheme.countDocuments(), Scheme.countDocuments({ published: true }), Scheme.countDocuments({ dataStatus: "demo" }),
    Scheme.countDocuments({ $or: [{ lastVerifiedAt: null }, { lastVerifiedAt: { $lt: stale } }] }),
    EligibilityRule.countDocuments(), Article.countDocuments(), Update.countDocuments(), NewsletterSubscriber.countDocuments(),
    ContactMessage.countDocuments({ status: "new" }), Property.countDocuments({ status: "pending" }), Scheme.countDocuments({ slug: /^sample-/ }),
  ]);
  res.json({ schemes, published, demo, stale: staleCount, rules, articles, updates, subs, newMsgs, pendingProps, oldSample });
});

// ---------- Schemes ----------
const schemeError = (e: any) => (e.code === 11000 ? "A scheme with this slug already exists." : e.message ?? "Could not save");
const zodText = (e: z.ZodError) => e.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");

adminRouter.get("/schemes", async (req, res) => {
  const per = 15, page = Math.max(1, Number(req.query.page) || 1);
  const q = typeof req.query.q === "string" ? req.query.q : "";
  const status = typeof req.query.status === "string" ? req.query.status : "";
  const f: any = {};
  if (q) f.name = new RegExp(escapeRegex(q), "i");
  if (status === "published") f.published = true;
  if (status === "draft") f.published = false;
  if (status === "demo") f.dataStatus = "demo";
  const [items, total] = await Promise.all([
    Scheme.find(f).populate("category", "name").sort({ updatedAt: -1 }).skip((page - 1) * per).limit(per).lean(),
    Scheme.countDocuments(f),
  ]);
  res.json({ rows: plain(items), total, page, pages: Math.max(1, Math.ceil(total / per)) });
});

adminRouter.get("/schemes/:id", async (req, res) => {
  const scheme = await Scheme.findById(req.params.id).lean();
  if (!scheme) return res.status(404).json({ error: "Not found" });
  const rules = await EligibilityRule.find({ scheme: req.params.id }).lean();
  res.json({ scheme: plain(scheme), rules: plain(rules) });
});

adminRouter.post("/schemes", async (req, res) => {
  const p = schemeInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: zodText(p.error) });
  try {
    const { rules, ...data } = p.data;
    const rulesDocs = (() => { try { return buildRules(rules, null); } catch (e: any) { throw new Error("Rule error: " + e.message); } })();
    const doc = await Scheme.create({ ...data, lastVerifiedAt: data.lastVerifiedAt || undefined });
    if (rulesDocs.length) await EligibilityRule.insertMany(rulesDocs.map((r) => ({ ...r, scheme: doc._id })));
    await AdminLog.create({ admin: req.admin!.id, action: "create", entity: "scheme", entityId: String(doc._id), detail: doc.name });
    await revalidateFrontend();
    res.json({ ok: true, id: String(doc._id) });
  } catch (e: any) {
    res.status(400).json({ error: schemeError(e) });
  }
});

adminRouter.put("/schemes/:id", async (req, res) => {
  const id = req.params.id;
  const p = schemeInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: zodText(p.error) });
  try {
    const { rules, ...data } = p.data;
    const docs = buildRules(rules, id);
    await Scheme.updateOne({ _id: id }, { $set: { ...data, lastVerifiedAt: data.lastVerifiedAt || null } });
    await EligibilityRule.deleteMany({ scheme: id });
    if (docs.length) await EligibilityRule.insertMany(docs);
    await AdminLog.create({ admin: req.admin!.id, action: "update", entity: "scheme", entityId: id, detail: data.name });
    await revalidateFrontend();
    res.json({ ok: true });
  } catch (e: any) {
    res.status(400).json({ error: schemeError(e) });
  }
});

adminRouter.patch("/schemes/:id", async (req, res) => {
  const id = req.params.id;
  const p = z.object({ published: z.boolean() }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  await Scheme.updateOne({ _id: id }, { $set: { published: p.data.published } });
  await AdminLog.create({ admin: req.admin!.id, action: p.data.published ? "publish" : "unpublish", entity: "scheme", entityId: id });
  await revalidateFrontend();
  res.json({ ok: true });
});

adminRouter.delete("/schemes/:id", async (req, res) => {
  const id = req.params.id;
  await Scheme.deleteOne({ _id: id });
  await EligibilityRule.deleteMany({ scheme: id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "scheme", entityId: id });
  await revalidateFrontend();
  res.json({ ok: true });
});

// ---------- Properties ----------
adminRouter.get("/properties", async (req, res) => {
  const status = typeof req.query.status === "string" ? req.query.status : "";
  const st = ["pending", "approved", "rejected"].includes(status) ? status : undefined;
  res.json(plain(await Property.find(st ? { status: st } : {}).sort({ createdAt: -1 }).limit(100).lean()));
});

adminRouter.patch("/properties/:id", async (req, res) => {
  const id = req.params.id;
  const p = z.object({ status: z.enum(["pending", "approved", "rejected"]) }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  await Property.updateOne({ _id: id }, { $set: { status: p.data.status } });
  await AdminLog.create({ admin: req.admin!.id, action: p.data.status, entity: "property", entityId: id });
  await revalidateFrontend();
  res.json({ ok: true });
});

adminRouter.delete("/properties/:id", async (req, res) => {
  const id = req.params.id;
  await Property.deleteOne({ _id: id });
  await PropertyEnquiry.deleteMany({ property: id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "property", entityId: id });
  await revalidateFrontend();
  res.json({ ok: true });
});

// ---------- Contact messages ----------
adminRouter.get("/messages", async (_req, res) => {
  res.json(plain(await ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean()));
});

adminRouter.patch("/messages/:id", async (req, res) => {
  const p = z.object({ status: z.enum(["new", "read"]) }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  await ContactMessage.updateOne({ _id: req.params.id }, { $set: { status: p.data.status } });
  res.json({ ok: true });
});

adminRouter.delete("/messages/:id", async (req, res) => {
  await ContactMessage.deleteOne({ _id: req.params.id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "contact_message", entityId: req.params.id });
  res.json({ ok: true });
});

// ---------- Property enquiries ----------
adminRouter.get("/enquiries", async (_req, res) => {
  res.json(plain(await PropertyEnquiry.find().populate("property", "title city").sort({ createdAt: -1 }).limit(100).lean()));
});
