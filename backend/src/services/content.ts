import { connectDB, Scheme, SchemeCategory, State, Article, Update } from "@pmhousing/database";
import { plain, escapeRegex } from "../utils/format";

// The public site shows only checked content. Demo or draft records stay visible to the admin only.
const SCHEME_OK = { published: true, dataStatus: "verified" };
const ARTICLE_OK = { published: true, dataStatus: { $in: ["verified", "editorial"] } };
const UPDATE_OK = { published: true, dataStatus: "verified" };

const CAT_ORDER = ["housing", "farmers", "women-family", "education", "healthcare", "employment", "financial-assistance", "social-welfare"];

export const getCategories = async () => {
  await connectDB();
  const list = plain<any[]>(await SchemeCategory.find().lean());
  return list.sort((a, b) => (CAT_ORDER.indexOf(a.slug) + 1 || 99) - (CAT_ORDER.indexOf(b.slug) + 1 || 99));
};
export const getStates = async () => {
  await connectDB();
  return plain<any[]>(await State.find().sort({ name: 1 }).lean());
};

export type SchemeQuery = { q?: string; category?: string; level?: string; state?: string; page?: number; perPage?: number };
export const listSchemes = async (p: SchemeQuery) => {
  await connectDB();
  const filter: any = { ...SCHEME_OK };
  if (p.q) { const re = new RegExp(escapeRegex(p.q), "i"); filter.$or = [{ name: re }, { shortDescription: re }]; }
  if (p.level === "central" || p.level === "state") filter.level = p.level;
  if (p.category) { const c = await SchemeCategory.findOne({ slug: p.category }).lean<any>(); filter.category = c?._id ?? null; }
  if (p.state) {
    const s = await State.findOne({ slug: p.state }).lean<any>();
    filter.$and = [{ $or: [{ states: { $size: 0 } }, { states: s?._id ?? null }] }];
  }
  const perPage = p.perPage ?? 9, page = Math.max(1, p.page ?? 1);
  const [items, total] = await Promise.all([
    Scheme.find(filter).populate("category", "name slug").populate("states", "name slug")
      .sort({ name: 1 }).skip((page - 1) * perPage).limit(perPage).lean(),
    Scheme.countDocuments(filter),
  ]);
  return { items: plain<any[]>(items), total, page, pages: Math.max(1, Math.ceil(total / perPage)) };
};

export const getScheme = async (slug: string) => {
  await connectDB();
  const s = await Scheme.findOne({ slug, ...SCHEME_OK })
    .populate("category", "name slug").populate("states", "name slug")
    .populate({ path: "relatedSchemes", select: "name slug shortDescription", match: SCHEME_OK }).lean();
  return s ? plain<any>(s) : null;
};

export const listArticles = async (opts: { category?: string; kind?: string; limit?: number; q?: string } = {}) => {
  await connectDB();
  const filter: any = { ...ARTICLE_OK };
  if (opts.category) filter.category = opts.category;
  if (opts.kind) filter.kind = opts.kind;
  if (opts.q) { const re = new RegExp(escapeRegex(opts.q), "i"); filter.$or = [{ title: re }, { excerpt: re }]; }
  return plain<any[]>(await Article.find(filter).sort({ publishedAt: -1, title: 1 }).limit(opts.limit ?? 50).lean());
};
export const getArticle = async (slug: string) => {
  await connectDB();
  const a = await Article.findOne({ slug, ...ARTICLE_OK }).lean();
  return a ? plain<any>(a) : null;
};
export const listUpdates = async (limit = 20) => {
  await connectDB();
  return plain<any[]>(await Update.find(UPDATE_OK).sort({ publishedAt: -1 }).limit(limit).lean());
};

export type SearchHit = { type: "scheme" | "guide" | "update"; title: string; summary: string; href: string; category?: string };
export const searchAll = async (q: string, type?: string, limit = 30): Promise<SearchHit[]> => {
  await connectDB();
  const re = new RegExp(escapeRegex(q), "i");
  const [s, a, u] = await Promise.all([
    !type || type === "scheme" ? Scheme.find({ ...SCHEME_OK, $or: [{ name: re }, { shortDescription: re }, { purpose: re }] }).populate("category", "name").limit(limit).lean<any[]>() : [],
    !type || type === "guide" ? Article.find({ ...ARTICLE_OK, $or: [{ title: re }, { excerpt: re }, { tags: re }] }).limit(limit).lean<any[]>() : [],
    !type || type === "update" ? Update.find({ ...UPDATE_OK, $or: [{ title: re }, { summary: re }] }).limit(limit).lean<any[]>() : [],
  ]);
  const hits: SearchHit[] = [
    ...s.map((x: any) => ({ type: "scheme" as const, title: x.name, summary: x.shortDescription, href: `/schemes/${x.slug}`, category: x.category?.name })),
    ...a.map((x: any) => ({ type: "guide" as const, title: x.title, summary: x.excerpt, href: `/guides/${x.slug}`, category: x.category })),
    ...u.map((x: any) => ({ type: "update" as const, title: x.title, summary: x.summary, href: `/updates`, category: x.category })),
  ];
  return hits.slice(0, limit);
};
