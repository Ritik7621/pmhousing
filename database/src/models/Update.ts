import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const Update = m("Update", new Schema({
  title: { type: String, required: true },
  summary: { type: String, required: true },
  category: String,
  sourceUrl: { type: String, required: true },
  published: { type: Boolean, default: false, index: true },
  dataStatus: { type: String, enum: ["demo", "verified"], default: "demo" },
  publishedAt: Date,
  lastVerifiedAt: Date,
}, T));
