import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const SchemeCategory = m("SchemeCategory", new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: String,
}, T));
