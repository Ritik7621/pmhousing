import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const PropertyEnquiry = m("PropertyEnquiry", new Schema({
  property: { type: Types.ObjectId, ref: "Property", required: true, index: true },
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  phone: String,
  message: { type: String, required: true },
  consent: { type: Boolean, required: true },
  status: { type: String, enum: ["new", "read", "closed"], default: "new", index: true },
}, T));
