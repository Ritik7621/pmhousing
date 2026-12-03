import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const NewsletterSubscriber = m("NewsletterSubscriber", new Schema({
  email: { type: String, required: true, unique: true, lowercase: true },
  consent: { type: Boolean, required: true },
  consentAt: { type: Date, default: Date.now },
}, T));
