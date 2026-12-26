// Everything under /api/admin. Only the ONE admin account gets in (see middleware/auth.ts).
import { Router } from "express";
import { z } from "zod";
import {
  connectDB, isValidObjectId, Scheme, EligibilityRule, Article, Update, NewsletterSubscriber,
  ContactMessage, Property, PropertyEnquiry, AdminLog, User, LoanInfo,
} from "@pmhousing/database";
import { requireAdmin } from "../middleware/auth";
import { escapeRegex, plain } from "../utils/format";
import { buildRules, ruleInput, schemeInput } from "../validators/schemeInput";
import { adminPropertyInput, parseDocs, parseList } from "../validators/property";
import { loanInput } from "../validators/loan";
import { slugify } from "../utils/format";
import { env } from "../config/env";
import { revalidateFrontend } from "../services/revalidate";

export const adminRouter = Router();
adminRouter.use(requireAdmin);
adminRouter.use(async (_req, _res, next) => { await connectDB(); next(); });
adminRouter.param("id", (_req, res, next, id) => (isValidObjectId(id) ? next() : res.status(400).json({ error: "Invalid id" })));

// ---------- Dashboard ----------
adminRouter.get("/dashboard", async (_req, res) => {
  const stale = new Date(Date.now() - 180 * 864e5);
  const [schemes, published, demo, staleCount, rules, articles, updates, subs, newMsgs, pendingProps, oldSample, users, loans, newEnquiries, properties] = await Promise.all([
    Scheme.countDocuments(), Scheme.countDocuments({ published: true }), Scheme.countDocuments({ dataStatus: "demo" }),
    Scheme.countDocuments({ $or: [{ lastVerifiedAt: null }, { lastVerifiedAt: { $lt: stale } }] }),
    EligibilityRule.countDocuments(), Article.countDocuments(), Update.countDocuments(), NewsletterSubscriber.countDocuments(),
    ContactMessage.countDocuments({ status: "new" }), Property.countDocuments({ status: "pending" }), Scheme.countDocuments({ slug: /^sample-/ }),
    User.countDocuments(), LoanInfo.countDocuments(), PropertyEnquiry.countDocuments({ status: "new" }), Property.countDocuments(),
  ]);
  res.json({ schemes, published, demo, stale: staleCount, rules, articles, updates, subs, newMsgs, pendingProps, oldSample, users, loans, newEnquiries, properties });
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

const propertyFields = (d: ReturnType<typeof adminPropertyInput.parse>) => ({
  title: d.title, purpose: d.purpose, type: d.type, city: d.city, locality: d.locality, state: d.state, price: d.price, bhk: d.bhk,
  areaSqft: d.areaSqft, description: d.description, amenities: parseList(d.amenities), documents: parseDocs(d.documents),
  ownerName: d.ownerName, ownerType: d.ownerType, reraNumber: d.reraNumber, status: d.status,
});

adminRouter.post("/properties", async (req, res) => {
  const p = adminPropertyInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` });
  const doc = await Property.create({ ...propertyFields(p.data), slug: `${slugify(p.data.title)}-${Math.random().toString(36).slice(2, 7)}`, owner: req.admin!.id, dataStatus: "admin" });
  await AdminLog.create({ admin: req.admin!.id, action: "create", entity: "property", entityId: String(doc._id), detail: doc.title });
  await revalidateFrontend();
  res.json({ ok: true, id: String(doc._id) });
});

adminRouter.get("/properties/:id", async (req, res) => {
  const p = await Property.findById(req.params.id).lean();
  if (!p) return res.status(404).json({ error: "Not found" });
  res.json(plain(p));
});

adminRouter.put("/properties/:id", async (req, res) => {
  const p = adminPropertyInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: `${p.error.issues[0].path.join(".")}: ${p.error.issues[0].message}` });
  const r = await Property.updateOne({ _id: req.params.id }, { $set: propertyFields(p.data) });
  if (!r.matchedCount) return res.status(404).json({ error: "Not found" });
  await AdminLog.create({ admin: req.admin!.id, action: "update", entity: "property", entityId: req.params.id, detail: p.data.title });
  await revalidateFrontend();
  res.json({ ok: true });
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
adminRouter.patch("/enquiries/:id", async (req, res) => {
  const p = z.object({ status: z.enum(["new", "read", "closed"]) }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  await PropertyEnquiry.updateOne({ _id: req.params.id }, { $set: { status: p.data.status } });
  res.json({ ok: true });
});

adminRouter.delete("/enquiries/:id", async (req, res) => {
  await PropertyEnquiry.deleteOne({ _id: req.params.id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "property_enquiry", entityId: req.params.id });
  res.json({ ok: true });
});

// ---------- Users ----------
const protectedUser = (u: any, adminId: string) => u.role === "admin" || String(u._id) === adminId || (env.adminEmail && u.email === env.adminEmail);

adminRouter.get("/users", async (req, res) => {
  const per = 20, page = Math.max(1, Number(req.query.page) || 1);
  const q = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const role = typeof req.query.role === "string" ? req.query.role : "";
  const f: any = {};
  if (q) f.$or = [{ name: new RegExp(escapeRegex(q), "i") }, { email: new RegExp(escapeRegex(q), "i") }];
  if (["user", "buyer", "owner", "agent", "admin"].includes(role)) f.role = role;
  const [rows, total] = await Promise.all([
    User.find(f, "name email role disabled createdAt lastLoginAt").sort({ createdAt: -1 }).skip((page - 1) * per).limit(per).lean(),
    User.countDocuments(f),
  ]);
  res.json({ rows: plain(rows), total, page, pages: Math.max(1, Math.ceil(total / per)) });
});

adminRouter.patch("/users/:id", async (req, res) => {
  const p = z.object({ role: z.enum(["user", "buyer", "owner", "agent"]).optional(), disabled: z.boolean().optional() }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  const u = await User.findById(req.params.id).lean<any>();
  if (!u) return res.status(404).json({ error: "Not found" });
  if (protectedUser(u, req.admin!.id)) return res.status(400).json({ error: "The admin account cannot be changed here." });
  await User.updateOne({ _id: u._id }, { $set: p.data });
  await AdminLog.create({ admin: req.admin!.id, action: "update", entity: "user", entityId: String(u._id), detail: JSON.stringify(p.data) });
  res.json({ ok: true });
});

adminRouter.delete("/users/:id", async (req, res) => {
  const u = await User.findById(req.params.id).lean<any>();
  if (!u) return res.status(404).json({ error: "Not found" });
  if (protectedUser(u, req.admin!.id)) return res.status(400).json({ error: "The admin account cannot be deleted." });
  await User.deleteOne({ _id: u._id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "user", entityId: String(u._id), detail: u.email });
  res.json({ ok: true });
});

// ---------- Loan information ----------
const loanDoc = (d: ReturnType<typeof loanInput.parse>) => ({ ...d, officialUrl: d.officialUrl || undefined, lastVerifiedAt: d.lastVerifiedAt || null });

adminRouter.get("/loans", async (_req, res) => {
  res.json(plain(await LoanInfo.find().sort({ updatedAt: -1 }).lean()));
});

adminRouter.get("/loans/:id", async (req, res) => {
  const l = await LoanInfo.findById(req.params.id).lean();
  if (!l) return res.status(404).json({ error: "Not found" });
  res.json(plain(l));
});

adminRouter.post("/loans", async (req, res) => {
  const p = loanInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: zodText(p.error) });
  try {
    const doc = await LoanInfo.create(loanDoc(p.data));
    await AdminLog.create({ admin: req.admin!.id, action: "create", entity: "loan", entityId: String(doc._id), detail: doc.name });
    await revalidateFrontend();
    res.json({ ok: true, id: String(doc._id) });
  } catch (e: any) { res.status(400).json({ error: e.code === 11000 ? "A loan with this slug already exists." : e.message ?? "Could not save" }); }
});

adminRouter.put("/loans/:id", async (req, res) => {
  const p = loanInput.safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: zodText(p.error) });
  try {
    const r = await LoanInfo.updateOne({ _id: req.params.id }, { $set: loanDoc(p.data) });
    if (!r.matchedCount) return res.status(404).json({ error: "Not found" });
    await AdminLog.create({ admin: req.admin!.id, action: "update", entity: "loan", entityId: req.params.id, detail: p.data.name });
    await revalidateFrontend();
    res.json({ ok: true });
  } catch (e: any) { res.status(400).json({ error: e.code === 11000 ? "A loan with this slug already exists." : e.message ?? "Could not save" }); }
});

adminRouter.patch("/loans/:id", async (req, res) => {
  const p = z.object({ published: z.boolean() }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: "Invalid body" });
  await LoanInfo.updateOne({ _id: req.params.id }, { $set: { published: p.data.published } });
  await AdminLog.create({ admin: req.admin!.id, action: p.data.published ? "publish" : "unpublish", entity: "loan", entityId: req.params.id });
  await revalidateFrontend();
  res.json({ ok: true });
});

adminRouter.delete("/loans/:id", async (req, res) => {
  await LoanInfo.deleteOne({ _id: req.params.id });
  await AdminLog.create({ admin: req.admin!.id, action: "delete", entity: "loan", entityId: req.params.id });
  await revalidateFrontend();
  res.json({ ok: true });
});

// ---------- Eligibility criteria (the rules the Eligibility Checker uses) ----------
adminRouter.get("/eligibility", async (_req, res) => {
  const [schemes, rules] = await Promise.all([
    Scheme.find({}, "name slug level published category").populate("category", "name").sort({ name: 1 }).lean<any[]>(),
    EligibilityRule.find().lean<any[]>(),
  ]);
  res.json(plain(schemes.map((s) => ({ ...s, rules: rules.filter((r) => String(r.scheme) === String(s._id)) }))));
});

adminRouter.put("/eligibility/:id", async (req, res) => {
  const p = z.object({ rules: z.array(ruleInput).default([]) }).safeParse(req.body);
  if (!p.success) return res.status(400).json({ error: zodText(p.error) });
  if (!(await Scheme.exists({ _id: req.params.id }))) return res.status(404).json({ error: "Not found" });
  try {
    const docs = buildRules(p.data.rules, req.params.id);
    await EligibilityRule.deleteMany({ scheme: req.params.id });
    if (docs.length) await EligibilityRule.insertMany(docs);
  } catch (e: any) { return res.status(400).json({ error: "Rule error: " + (e.message ?? "invalid value") }); }
  await AdminLog.create({ admin: req.admin!.id, action: "update", entity: "eligibility", entityId: req.params.id, detail: `${p.data.rules.length} rules` });
  await revalidateFrontend();
  res.json({ ok: true });
});
