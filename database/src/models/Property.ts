import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const Property = m("Property", new Schema({
  title: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true },
  purpose: { type: String, enum: ["buy", "rent"], required: true, index: true },
  type: { type: String, enum: ["apartment", "house", "villa", "plot", "commercial"], required: true, index: true },
  city: { type: String, required: true, index: true },
  locality: String,
  state: String,
  price: { type: Number, required: true, min: 0, index: true },
  bhk: { type: Number, default: 0 },
  areaSqft: Number,
  description: String,
  amenities: [String],
  documents: [String], // papers the seller says they have (keys, see frontend/src/lib/sellDocs.ts)
  ownerName: String,
  ownerType: { type: String, enum: ["owner", "agent", "builder"], default: "owner" },
  reraNumber: String,
  owner: { type: Types.ObjectId, ref: "User", index: true },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending", index: true },
  dataStatus: { type: String, enum: ["demo", "user", "admin"], default: "user" },
}, T));
