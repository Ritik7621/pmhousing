import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const User = m("User", new Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true, lowercase: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["user", "buyer", "owner", "agent", "admin"], default: "user" },
  disabled: { type: Boolean, default: false, index: true }, // a disabled user cannot log in or post
  lastLoginAt: Date,
}, T));
