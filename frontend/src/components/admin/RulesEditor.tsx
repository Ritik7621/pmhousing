"use client";

export type Rule = { field: string; operator: string; value: string; required: boolean; label: string; sourceNote?: string };
export const FIELDS = ["age", "annualIncome", "familySize", "category", "occupation", "gender", "firstTimeBuyer", "ownsHouse", "propertyValue", "housingRequirement"];
export const OPS = ["eq", "neq", "lt", "lte", "gt", "gte", "between", "in", "notIn"];
const inp = "w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm";

// Rows of eligibility rules: field, operator, value, the label users see, and whether the rule is required
export default function RulesEditor({ rules, onChange }: { rules: Rule[]; onChange: (r: Rule[]) => void }) {
  const setRule = (i: number, k: keyof Rule, v: any) => onChange(rules.map((r, j) => (j === i ? { ...r, [k]: v } : r)));
  return (
    <div>
      {rules.map((r, i) => (
        <div key={i} className="mb-3 grid gap-2 rounded-xl bg-slate-50 p-3 sm:grid-cols-6">
          <select aria-label="Field" className={inp} value={r.field} onChange={(e) => setRule(i, "field", e.target.value)}>{FIELDS.map((x) => <option key={x}>{x}</option>)}</select>
          <select aria-label="Operator" className={inp} value={r.operator} onChange={(e) => setRule(i, "operator", e.target.value)}>{OPS.map((x) => <option key={x}>{x}</option>)}</select>
          <input aria-label="Value" required placeholder="value" className={inp} value={r.value} onChange={(e) => setRule(i, "value", e.target.value)} />
          <input aria-label="Label shown to user" required placeholder="Label shown to user" className={inp + " sm:col-span-2"} value={r.label} onChange={(e) => setRule(i, "label", e.target.value)} />
          <div className="flex items-center justify-between gap-2"><label className="flex items-center gap-1 text-xs"><input type="checkbox" checked={r.required} onChange={(e) => setRule(i, "required", e.target.checked)} />required</label><button type="button" onClick={() => onChange(rules.filter((_, j) => j !== i))} className="text-xs text-red-700">Remove</button></div>
          <input aria-label="Source note" placeholder="Where was this verified? (source note)" className={inp + " sm:col-span-6"} value={r.sourceNote ?? ""} onChange={(e) => setRule(i, "sourceNote", e.target.value)} />
        </div>
      ))}
      <button type="button" onClick={() => onChange([...rules, { field: "age", operator: "gte", value: "", required: true, label: "" }])} className="rounded-lg border px-3 py-1.5 text-sm font-medium">Add rule</button>
    </div>
  );
}
