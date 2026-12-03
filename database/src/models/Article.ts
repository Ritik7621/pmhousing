import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const Article = m("Article", new Schema({
  kind: { type: String, enum: ["guide", "article"], default: "guide", index: true },
  title: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  excerpt: { type: String, required: true },
  category: { type: String, required: true, index: true },
  tags: [String],
  featuredImage: String,
  authorName: { type: String, default: "PMHousing Editorial Team" },
  intro: String,
  whoCanUse: String,
  requiredDocuments: [String],
  steps: [String],
  safetyTips: [String],
  body: String,
  officialUrl: String,
  faqs: [{ question: String, answer: String }],
  seoTitle: String,
  seoDescription: String,
  published: { type: Boolean, default: false, index: true },
  dataStatus: { type: String, enum: ["demo", "verified", "editorial"], default: "demo" },
  publishedAt: Date,
  lastVerifiedAt: Date,
}, T));
