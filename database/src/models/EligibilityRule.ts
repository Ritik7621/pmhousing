import { Schema, Types } from "mongoose";
import { m, T } from "./_helpers";

export const EligibilityRule = m("EligibilityRule", new Schema({
  scheme: { type: Types.ObjectId, ref: "Scheme", required: true, index: true },
  field: { type: String, required: true, enum: ["age", "annualIncome", "familySize", "category", "occupation", "gender", "firstTimeBuyer", "ownsHouse", "propertyValue", "housingRequirement"] },
  operator: { type: String, required: true, enum: ["eq", "neq", "lt", "lte", "gt", "gte", "between", "in", "notIn"] },
  value: { type: Schema.Types.Mixed, required: true },
  required: { type: Boolean, default: true },
  label: { type: String, required: true },
  sourceNote: String,
}, T));
