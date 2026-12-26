export const LOAN_TYPES: [string, string][] = [
  ["home-loan", "Home loan"], ["plot-loan", "Plot loan"], ["construction-loan", "Construction loan"], ["home-improvement", "Home improvement loan"],
  ["balance-transfer", "Balance transfer"], ["subsidy", "Subsidy"], ["other", "Other"],
];
export const loanTypeLabel = (k?: string) => LOAN_TYPES.find(([key]) => key === k)?.[1] ?? "Loan";
