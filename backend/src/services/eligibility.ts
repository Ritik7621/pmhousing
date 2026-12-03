// Generic rule engine. Rules come from MongoDB (EligibilityRule) - nothing is hardcoded per scheme.
export type UserInput = {
  age?: number; state?: string; annualIncome?: number; familySize?: number; category?: string;
  occupation?: string; gender?: string; firstTimeBuyer?: boolean; ownsHouse?: boolean;
  propertyValue?: number; housingRequirement?: string;
};
export type Rule = { field: keyof UserInput | string; operator: string; value: any; required: boolean; label: string };
export type RuleOutcome = "pass" | "fail" | "unknown";
export type Status = "Potentially Eligible" | "More Information Required" | "Likely Not Eligible";

export const NUMERIC_FIELDS = ["age", "annualIncome", "familySize", "propertyValue"];
export const BOOLEAN_FIELDS = ["firstTimeBuyer", "ownsHouse"];

// Converts the text typed in the admin form into the right stored type.
export function normalizeRuleValue(field: string, operator: string, raw: string): any {
  const parts = raw.split(",").map((s) => s.trim()).filter(Boolean);
  const one = (s: string) => {
    if (NUMERIC_FIELDS.includes(field)) { const n = Number(s); if (Number.isNaN(n)) throw new Error(`"${s}" is not a number`); return n; }
    if (BOOLEAN_FIELDS.includes(field)) return ["true", "yes", "y", "1"].includes(s.toLowerCase());
    return s.toLowerCase();
  };
  if (operator === "between") {
    if (parts.length !== 2) throw new Error("'between' needs two values like 18,35");
    return parts.map(one);
  }
  if (operator === "in" || operator === "notIn") return parts.map(one);
  return one(parts[0] ?? "");
}

export function evaluateRule(rule: Rule, input: UserInput): RuleOutcome {
  let v: any = (input as any)[rule.field];
  if (v === undefined || v === null || v === "" || Number.isNaN(v)) return "unknown";
  if (typeof v === "string") v = v.toLowerCase();
  const x = rule.value;
  switch (rule.operator) {
    case "eq": return v === x ? "pass" : "fail";
    case "neq": return v !== x ? "pass" : "fail";
    case "lt": return v < x ? "pass" : "fail";
    case "lte": return v <= x ? "pass" : "fail";
    case "gt": return v > x ? "pass" : "fail";
    case "gte": return v >= x ? "pass" : "fail";
    case "between": return v >= x[0] && v <= x[1] ? "pass" : "fail";
    case "in": return (x as any[]).includes(v) ? "pass" : "fail";
    case "notIn": return !(x as any[]).includes(v) ? "pass" : "fail";
    default: return "unknown";
  }
}

export function evaluateScheme(rules: Rule[], input: UserInput, schemeStateSlugs: string[]) {
  const satisfied: string[] = [], unsatisfied: string[] = [], unknown: string[] = [];
  let status: Status = "Potentially Eligible";
  let anyFailRequired = false, anyUnknownRequired = false;

  const all: { label: string; outcome: RuleOutcome; required: boolean }[] = rules.map((r) => ({
    label: r.label, required: r.required, outcome: evaluateRule(r, input),
  }));
  // Scheme limited to certain states -> acts as an implicit required rule.
  if (schemeStateSlugs.length) {
    const label = "Available only in selected states";
    const outcome: RuleOutcome = !input.state ? "unknown" : schemeStateSlugs.includes(input.state) ? "pass" : "fail";
    all.push({ label, outcome, required: true });
  }
  for (const r of all) {
    if (r.outcome === "pass") satisfied.push(r.label);
    else if (r.outcome === "fail") { unsatisfied.push(r.label); if (r.required) anyFailRequired = true; }
    else { unknown.push(r.label); if (r.required) anyUnknownRequired = true; }
  }
  const requiredCount = all.filter((r) => r.required).length;
  if (anyFailRequired) status = "Likely Not Eligible";
  else if (anyUnknownRequired || requiredCount === 0) status = "More Information Required";
  return { status, satisfied, unsatisfied, unknown, noRules: requiredCount === 0 };
}
