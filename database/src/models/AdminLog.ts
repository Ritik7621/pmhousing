import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const AdminLog = m("AdminLog", new Schema({
  admin: { type: Types.ObjectId, ref: "User", index: true },
  action: String,
  entity: String,
  entityId: String,
  detail: String,
}, T));
