import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const ContactMessage = m("ContactMessage", new Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, lowercase: true },
  topic: { type: String, enum: ["general", "correction", "partnership", "other"], default: "general" },
  message: { type: String, required: true },
  consent: { type: Boolean, required: true },
  status: { type: String, enum: ["new", "read"], default: "new", index: true },
}, T));
