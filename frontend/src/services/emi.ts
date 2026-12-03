// Standard reducing-balance EMI:  EMI = P * r * (1+r)^n / ((1+r)^n - 1)
// r = annual rate / 12 / 100,  n = tenure in months
export function calcEmi(principal: number, annualRate: number, years: number) {
  const n = Math.round(years * 12);
  const r = annualRate / 12 / 100;
  if (principal <= 0 || n <= 0) return { emi: 0, totalInterest: 0, totalPayment: 0, months: n };
  const emi = r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  const totalPayment = emi * n;
  return { emi, totalInterest: totalPayment - principal, totalPayment, months: n };
}

// Estimated eligibility: banks usually allow a fixed share of income (FOIR) to go to EMIs.
export function calcLoanEligibility(monthlyIncome: number, existingEmi: number, annualRate: number, years: number, foir = 0.5) {
  const n = Math.round(years * 12);
  const r = annualRate / 12 / 100;
  const maxEmi = Math.max(0, monthlyIncome * foir - existingEmi);
  if (n <= 0 || maxEmi <= 0) return { maxEmi: 0, loanAmount: 0, foir };
  const loanAmount = r === 0 ? maxEmi * n : (maxEmi * (Math.pow(1 + r, n) - 1)) / (r * Math.pow(1 + r, n));
  return { maxEmi, loanAmount, foir };
}
