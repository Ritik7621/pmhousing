import { Schema } from "mongoose";
import { m, T } from "./_helpers";

// Home loan information shown on the Loans page. Rates and fees change often, so they are free text
// that the admin writes (for example "8.35% to 9.15% a year, depending on your profile").
export const LoanInfo = m("LoanInfo", new Schema({
  name: { type: String, required: true, trim: true },
  slug: { type: String, required: true, unique: true, index: true },
  provider: { type: String, required: true, trim: true },
  loanType: { type: String, enum: ["home-loan", "plot-loan", "construction-loan", "home-improvement", "balance-transfer", "subsidy", "other"], default: "home-loan" },
  summary: { type: String, required: true, maxlength: 400 },
  interestRate: String,
  maxAmount: String,
  tenure: String,
  processingFee: String,
  eligibility: String,
  features: [String],
  requiredDocuments: [String],
  officialUrl: String,
  lastVerifiedAt: Date,
  published: { type: Boolean, default: false, index: true },
}, T));
