import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const State = m("State", new Schema({
  name: { type: String, required: true, unique: true },
  slug: { type: String, required: true, unique: true },
  type: { type: String, enum: ["state", "ut"], default: "state" },
}, T));
