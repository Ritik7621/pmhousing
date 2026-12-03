"use client";
import { useState } from "react";
import { calcEmi, calcLoanEligibility } from "@/services/emi";
import { inr } from "@/lib/format";

const box = "rounded-2xl border border-slate-200 bg-white p-6 sm:p-7";
const num = "h-11 w-full rounded-xl border border-slate-300 px-3 text-sm outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-100";

function Slider({ label, value, set, min, max, step, display }: { label: string; value: number; set: (n: number) => void; min: number; max: number; step: number; display: string }) {
  const id = label.replace(/\W/g, "");
  return (
    <div className="mb-5">
      <div className="mb-1.5 flex items-center justify-between gap-3"><label htmlFor={id} className="text-sm font-semibold text-slate-800">{label}</label><span className="rounded-lg bg-blue-50 px-2.5 py-1 text-sm font-bold text-blue-800">{display}</span></div>
      <input aria-label={`${label} slider`} type="range" min={min} max={max} step={step} value={value || 0} onChange={(e) => set(Number(e.target.value))} className="w-full accent-blue-700" />
      <input id={id} type="number" inputMode="decimal" min={min} max={max} step={step} value={Number.isNaN(value) ? "" : value} onChange={(e) => set(Number(e.target.value))} className={`${num} mt-2`} />
    </div>
  );
}
function Donut({ principal, interest }: { principal: number; interest: number }) {
  const total = principal + interest || 1; const p = (principal / total) * 100;
  return (
    <div className="relative h-40 w-40 shrink-0">
      <svg viewBox="0 0 36 36" className="h-40 w-40 -rotate-90" role="img" aria-label={`Principal ${p.toFixed(0)} percent, interest ${(100 - p).toFixed(0)} percent`}>
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#10b981" strokeWidth="4" />
        <circle cx="18" cy="18" r="15.9155" fill="none" stroke="#1d4ed8" strokeWidth="4" strokeDasharray={`${p} ${100 - p}`} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center"><div><p className="text-xs text-slate-500">Interest</p><p className="text-lg font-extrabold text-emerald-600">{(100 - p).toFixed(0)}%</p></div></div>
    </div>
  );
}
const Row = ({ k, v, dot }: { k: string; v: string; dot?: string }) => (
  <div className="flex items-center justify-between gap-3 border-b border-slate-100 py-2.5 last:border-0"><span className="flex items-center gap-2 text-sm text-slate-600">{dot && <span className={`h-2.5 w-2.5 rounded-full ${dot}`} />}{k}</span><span className="font-bold text-slate-900">{v}</span></div>
);

export function EmiCalculator() {
  const [amount, setAmount] = useState(3000000);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const r = calcEmi(amount, rate, years);
  return (
    <div className={box}>
      <h2 className="mb-5 text-xl font-extrabold text-navy-900">EMI Calculator</h2>
      <Slider label="Loan amount (Rs)" value={amount} set={setAmount} min={100000} max={50000000} step={50000} display={inr(amount)} />
      <Slider label="Interest rate (% per year)" value={rate} set={setRate} min={1} max={20} step={0.05} display={`${rate}%`} />
      <Slider label="Tenure (years)" value={years} set={setYears} min={1} max={30} step={1} display={`${years} years`} />
      <div className="mt-6 rounded-2xl bg-blue-50 p-5">
        <p className="text-sm font-semibold text-blue-900">Monthly EMI</p>
        <p className="text-4xl font-extrabold tracking-tight text-blue-800">{inr(Math.round(r.emi))}</p>
        <div className="mt-4 flex flex-col items-center gap-5 sm:flex-row">
          <Donut principal={amount} interest={r.totalInterest} />
          <div className="w-full"><Row k="Loan amount" v={inr(amount)} dot="bg-blue-700" /><Row k="Total interest" v={inr(Math.round(r.totalInterest))} dot="bg-emerald-500" /><Row k="Total repayment" v={inr(Math.round(r.totalPayment))} /></div>
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">Estimate using the standard reducing-balance formula. Actual bank offers may differ.</p>
    </div>
  );
}

export function LoanEligibilityCalculator() {
  const [income, setIncome] = useState(60000);
  const [existing, setExisting] = useState(0);
  const [rate, setRate] = useState(8.5);
  const [years, setYears] = useState(20);
  const e = calcLoanEligibility(income, existing, rate, years);
  const emi = calcEmi(e.loanAmount, rate, years);
  const pct = (n: number) => `${Math.max(0, Math.min(100, (n / (income || 1)) * 100))}%`;
  return (
    <div className={box}>
      <h2 className="mb-5 text-xl font-extrabold text-navy-900">Loan Eligibility Calculator</h2>
      <Slider label="Monthly income (Rs)" value={income} set={setIncome} min={10000} max={1000000} step={1000} display={inr(income)} />
      <Slider label="Existing monthly EMI (Rs)" value={existing} set={setExisting} min={0} max={500000} step={500} display={inr(existing)} />
      <Slider label="Interest rate (% per year)" value={rate} set={setRate} min={1} max={20} step={0.05} display={`${rate}%`} />
      <Slider label="Tenure (years)" value={years} set={setYears} min={1} max={30} step={1} display={`${years} years`} />
      <div className="mt-6 rounded-2xl bg-emerald-50 p-5">
        <p className="text-sm font-semibold text-emerald-900">Estimated loan eligibility</p>
        <p className="text-4xl font-extrabold tracking-tight text-emerald-700">{inr(Math.round(e.loanAmount))}</p>
        <p className="mt-4 text-sm font-semibold text-slate-800">Where your monthly income goes</p>
        <div className="mt-2 flex h-4 overflow-hidden rounded-full bg-white" role="img" aria-label="Affordability breakdown">
          <div className="bg-slate-400" style={{ width: pct(existing) }} />
          <div className="bg-emerald-500" style={{ width: pct(e.maxEmi) }} />
        </div>
        <div className="mt-3">
          <Row k="Existing EMI" v={inr(existing)} dot="bg-slate-400" />
          <Row k="Estimated new EMI" v={inr(Math.round(emi.emi))} dot="bg-emerald-500" />
          <Row k="Income available for EMIs (50%)" v={inr(Math.round(income * e.foir))} />
        </div>
      </div>
      <p className="mt-4 text-xs text-slate-500">Estimate only. We assume lenders allow about 50% of income for total EMIs. Real eligibility depends on the lender, credit score and documents.</p>
    </div>
  );
}
