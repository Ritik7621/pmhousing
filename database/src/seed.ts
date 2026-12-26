// Loads the starter data: Maharashtra housing and home-loan schemes, property guides and the admin user.
// Run with: npm run seed   (from the project root or /database; safe to run again, it updates instead of duplicating)
import path from "path";
import dotenv from "dotenv";
dotenv.config({ path: path.resolve(__dirname, "../.env") });
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { connectDB } from "./connection";
import { State, SchemeCategory, Scheme, EligibilityRule, User, Article, Update, Property } from "./models";
import type { G, S } from "./data/types";
import { CENTRAL_SCHEMES } from "./data/central";
import { MAHARASHTRA_GUIDES, MAHARASHTRA_SCHEMES } from "./data/maharashtra";
import { GENERAL_GUIDES } from "./data/guides";

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
const VERIFIED_ON = new Date("2026-11-28");

// The site covers Maharashtra housing and home loans only.
const STATES = ["Maharashtra"];
const CATEGORIES = [["Housing Schemes", "housing"], ["Home Loans & Subsidies", "home-loans"]];

// Content from earlier versions of the site that is no longer part of it. Removed on every seed run.
// (Schemes, guides and updates that you added yourself in the admin panel are NOT touched.)
const OLD_SCHEME_NAMES = [
  "Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)", "Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY)", "Sukanya Samriddhi Yojana (SSY)",
  "Mukhyamantri Kanya Sumangala Yojana (Uttar Pradesh)", "PM Vishwakarma Scheme", "National Scholarship Portal (NSP)",
  "Mukhyamantri Majhi Ladki Bahin Yojana (Maharashtra)", "Lek Ladki Yojana (Maharashtra)", "Mukhyamantri Annapurna Yojana (Maharashtra)",
  "Namo Shetkari Mahasanman Nidhi Yojana (Maharashtra)", "Mahatma Jyotirao Phule Jan Arogya Yojana (MJPJAY)", "Mukhyamantri Yuva Karya Prashikshan Yojana (Maharashtra)",
];
const OLD_GUIDE_SLUGS = ["aadhaar-update-guide", "pan-card-guide", "voter-id-guide", "ration-card-guide"];
const OLD_UPDATE_TITLES = ["PM-KISAN 22nd instalment released on 13 March 2026"];
const schemeSlug = (name: string) => slugify(name.replace(/\(.*?\)/g, ""));

async function main() {
  await connectDB();
  console.log("Connected. Seeding...");

  for (const n of STATES) await State.updateOne({ slug: slugify(n) }, { $set: { name: n, slug: slugify(n), type: "state" } }, { upsert: true });
  for (const [name, slug] of CATEGORIES) await SchemeCategory.updateOne({ slug }, { $set: { name, slug } }, { upsert: true });
  const cats = Object.fromEntries((await SchemeCategory.find().lean<any[]>()).map((c) => [c.slug, c._id]));
  const states = Object.fromEntries((await State.find().lean<any[]>()).map((s) => [s.slug, s._id]));

  // 1) remove old content
  const oldSchemes = await Scheme.find({ $or: [{ slug: /^sample-/ }, { slug: { $in: OLD_SCHEME_NAMES.map(schemeSlug) } }] }).lean<any[]>();
  for (const o of oldSchemes) { await EligibilityRule.deleteMany({ scheme: o._id }); await Scheme.deleteOne({ _id: o._id }); }
  if (oldSchemes.length) console.log(`Removed ${oldSchemes.length} schemes that are no longer part of the site.`);
  const oldGuides = await Article.deleteMany({ $or: [{ slug: { $in: OLD_GUIDE_SLUGS } }, { dataStatus: "demo" }] });
  const oldUpdates = await Update.deleteMany({ $or: [{ title: { $in: OLD_UPDATE_TITLES } }, { title: /^Demo update/ }] });
  if (oldGuides.deletedCount || oldUpdates.deletedCount) console.log(`Removed ${oldGuides.deletedCount} old guides and ${oldUpdates.deletedCount} old updates.`);

  // 2) schemes
  const ALL: S[] = [...MAHARASHTRA_SCHEMES, ...CENTRAL_SCHEMES];
  for (const d of ALL) {
    const slug = schemeSlug(d.name);
    const doc = await Scheme.findOneAndUpdate({ slug }, { $set: {
      name: d.name, slug, shortDescription: d.short, category: cats[d.cat], level: d.level, states: d.state ? [states[d.state]] : [],
      purpose: d.purpose, benefits: d.benefits, eligibilityOverview: d.eligibility, incomeRequirements: d.income, restrictions: d.restrictions,
      requiredDocuments: d.docs, howToApply: d.steps, applicationStatus: d.status, applicationDates: d.dates,
      faqs: d.faqs.map(([question, answer]) => ({ question, answer })), officialSourceUrl: d.url,
      dataStatus: "verified", lastVerifiedAt: d.verifiedOn ? new Date(d.verifiedOn) : VERIFIED_ON, published: true,
    } }, { upsert: true, new: true });
    await EligibilityRule.deleteMany({ scheme: doc._id });
    for (const [field, operator, value, label, required] of d.rules)
      await EligibilityRule.create({ scheme: doc._id, field, operator, value, label, required: required !== false, sourceNote: d.note });
  }
  console.log(`${ALL.length} verified schemes ready (${MAHARASHTRA_SCHEMES.length} Maharashtra, ${CENTRAL_SCHEMES.length} central).`);

  // categories that are no longer used and are empty
  const keepSlugs = CATEGORIES.map(([, s]) => s);
  for (const c of await SchemeCategory.find({ slug: { $nin: keepSlugs } }).lean<any[]>())
    if ((await Scheme.countDocuments({ category: c._id })) === 0) await SchemeCategory.deleteOne({ _id: c._id });

  // 3) guides
  const D = new Date("2026-12-01");
  const GUIDES: G[] = [...MAHARASHTRA_GUIDES, ...GENERAL_GUIDES];
  for (const g of GUIDES) await Article.updateOne({ slug: g.slug }, { $set: {
    slug: g.slug, title: g.title, category: g.category, kind: g.kind, excerpt: g.excerpt, intro: g.intro, whoCanUse: g.who, requiredDocuments: g.docs, steps: g.steps,
    body: g.body ?? "", safetyTips: g.tips, officialUrl: g.url, tags: g.tags, faqs: g.faqs.map(([question, answer]) => ({ question, answer })),
    published: true, dataStatus: g.status, publishedAt: D, lastVerifiedAt: g.status === "verified" ? D : undefined, authorName: "PMHousing Editorial Team",
  } }, { upsert: true });
  console.log(`${GUIDES.length} guides ready.`);

  const gone = await Property.deleteMany({ dataStatus: "demo" });
  if (gone.deletedCount) console.log(`Removed ${gone.deletedCount} old demo properties.`);

  // 4) admin user
  const email = (process.env.ADMIN_EMAIL ?? "").toLowerCase(), pw = process.env.ADMIN_PASSWORD ?? "";
  if (email && pw.length >= 8) {
    await User.updateOne({ email }, { $set: { name: "Admin", email, role: "admin", passwordHash: await bcrypt.hash(pw, 12) } }, { upsert: true });
    console.log(`Admin user ready: ${email}`);
  } else console.log("ADMIN_EMAIL / ADMIN_PASSWORD (min 8 chars) not set - admin user NOT created.");
  // The website caches data for ~2 minutes, so new seed data shows after that (or after any admin change).
  console.log("Seed complete.");
  await mongoose.disconnect();
}
main().catch((e) => { console.error(e); process.exit(1); });
