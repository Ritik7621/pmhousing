import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const Scheme = m("Scheme", new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, lowercase: true },
  shortDescription: { type: String, required: true, maxlength: 300 },
  category: { type: Types.ObjectId, ref: "SchemeCategory", required: true, index: true },
  level: { type: String, enum: ["central", "state"], required: true, index: true },
  states: [{ type: Types.ObjectId, ref: "State" }], // empty = all India
  purpose: String,
  benefits: [String],
  eligibilityOverview: String,
  incomeRequirements: String,
  restrictions: String,
  requiredDocuments: [String],
  howToApply: [String],
  applicationStatus: { type: String, enum: ["open", "closed", "ongoing", "unknown"], default: "unknown" },
  applicationDates: String,
  faqs: [{ question: String, answer: String }],
  relatedSchemes: [{ type: Types.ObjectId, ref: "Scheme" }],
  officialSourceUrl: { type: String, required: true },
  imageUrl: String, // optional picture for the scheme: a link, or a file in frontend/public/schemes (default: /schemes/<slug>.jpg)
  dataStatus: { type: String, enum: ["demo", "verified"], default: "demo", index: true },
  lastVerifiedAt: Date,
  published: { type: Boolean, default: false, index: true },
  seoTitle: String,
  seoDescription: String,
}, T));
