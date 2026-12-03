import { connectDB, Property } from "@pmhousing/database";
import { plain, escapeRegex } from "../utils/format";

// Only approved, real listings are public. Demo or rejected ones never appear.
const OK = { status: "approved", dataStatus: { $ne: "demo" } };

export type PropertyQuery = { q?: string; purpose?: string; type?: string; bhk?: string; min?: string; max?: string; page?: number; perPage?: number };

export const listProperties = async (p: PropertyQuery) => {
  await connectDB();
  const f: any = { ...OK };
  if (p.q) { const re = new RegExp(escapeRegex(p.q), "i"); f.$or = [{ city: re }, { locality: re }, { title: re }]; }
  if (p.purpose === "buy" || p.purpose === "rent") f.purpose = p.purpose;
  if (["apartment", "house", "villa", "plot", "commercial"].includes(p.type ?? "")) f.type = p.type;
  if (p.bhk) f.bhk = p.bhk === "4" ? { $gte: 4 } : Number(p.bhk);
  const price: any = {};
  if (p.min && !Number.isNaN(Number(p.min))) price.$gte = Number(p.min);
  if (p.max && !Number.isNaN(Number(p.max))) price.$lte = Number(p.max);
  if (Object.keys(price).length) f.price = price;
  const per = p.perPage ?? 9, page = Math.max(1, p.page ?? 1);
  const [items, total] = await Promise.all([Property.find(f).sort({ createdAt: -1 }).skip((page - 1) * per).limit(per).lean(), Property.countDocuments(f)]);
  return { items: plain<any[]>(items), total, page, pages: Math.max(1, Math.ceil(total / per)) };
};
export const getProperty = async (slug: string) => {
  await connectDB();
  const x = await Property.findOne({ slug, ...OK }).lean();
  return x ? plain<any>(x) : null;
};
export const featuredProperties = async (n = 3) => {
  await connectDB();
  return plain<any[]>(await Property.find(OK).sort({ createdAt: -1 }).limit(n).lean());
};
