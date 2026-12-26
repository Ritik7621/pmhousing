// Public read-only content: categories, states, schemes, guides, updates, search
import { Router } from "express";
import { connectDB, Scheme, Article, Property } from "@pmhousing/database";
import {
  getArticle, getCategories, getScheme, getStates, listArticles, listSchemes, listUpdates, searchAll,
} from "../services/content";
import { listLoans } from "../services/loans";

export const contentRouter = Router();
const str = (v: unknown) => (typeof v === "string" && v ? v : undefined);
const num = (v: unknown) => (v === undefined || v === "" ? undefined : Number(v));

contentRouter.get("/categories", async (_req, res) => { res.json(await getCategories()); });
contentRouter.get("/states", async (_req, res) => { res.json(await getStates()); });

contentRouter.get("/schemes", async (req, res) => {
  const { q, category, level, state } = req.query;
  res.json(await listSchemes({ q: str(q), category: str(category), level: str(level), state: str(state), page: num(req.query.page), perPage: num(req.query.perPage) }));
});
contentRouter.get("/schemes/:slug", async (req, res) => {
  const s = await getScheme(req.params.slug);
  if (!s) return res.status(404).json({ error: "Not found" });
  res.json(s);
});

contentRouter.get("/articles", async (req, res) => {
  res.json(await listArticles({ category: str(req.query.category), kind: str(req.query.kind), q: str(req.query.q), limit: num(req.query.limit) }));
});
contentRouter.get("/articles/:slug", async (req, res) => {
  const a = await getArticle(req.params.slug);
  if (!a) return res.status(404).json({ error: "Not found" });
  res.json(a);
});

contentRouter.get("/loans", async (_req, res) => { res.json(await listLoans()); });
contentRouter.get("/updates", async (req, res) => { res.json(await listUpdates(num(req.query.limit) ?? 20)); });

// Used by the header search box (limit) and the /search page (type)
contentRouter.get("/search", async (req, res) => {
  const q = (str(req.query.q) ?? "").trim().slice(0, 100);
  const limit = Math.min(num(req.query.limit) ?? 20, 50);
  if (q.length < 2) return res.json({ results: [] });
  try { res.json({ results: await searchAll(q, str(req.query.type), limit) }); }
  catch { res.status(500).json({ results: [], error: "Search unavailable" }); }
});

// Slugs for the frontend sitemap.xml
contentRouter.get("/sitemap", async (_req, res) => {
  await connectDB();
  const [schemes, articles, properties] = await Promise.all([
    Scheme.find({ published: true, dataStatus: "verified" }, "slug updatedAt").lean<any[]>(),
    Article.find({ published: true, dataStatus: { $in: ["verified", "editorial"] } }, "slug updatedAt").lean<any[]>(),
    Property.find({ status: "approved", dataStatus: { $ne: "demo" } }, "slug updatedAt").lean<any[]>(),
  ]);
  const pick = (a: any[]) => a.map((x) => ({ slug: x.slug, updatedAt: x.updatedAt }));
  res.json({ schemes: pick(schemes), articles: pick(articles), properties: pick(properties) });
});
