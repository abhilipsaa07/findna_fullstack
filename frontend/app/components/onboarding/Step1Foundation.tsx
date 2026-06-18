"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { FinancialFoundation } from "@/app/types";

interface Props {
  data: FinancialFoundation;
  onChange: (data: FinancialFoundation) => void;
  onNext: () => void;
}

const fields = [
  { key: "monthly_income",   label: "Monthly Income (₹)" },
  { key: "monthly_expenses", label: "Monthly Expenses (₹)" },
  { key: "total_savings",    label: "Total Savings / Investments (₹)" },
  { key: "total_debt",       label: "Total Debt / Loans (₹)" },
  { key: "monthly_emi",      label: "Monthly EMI (₹)" },
  { key: "emergency_fund_months", label: "Emergency Fund (months)" },
];

export default function Step1Foundation({ data, onChange, onNext }: Props) {
  const [local, setLocal] = useState(data);

  const update = (key: keyof FinancialFoundation, value: number) => {
    const updated = { ...local, [key]: value };
    if (updated.monthly_income > 0) {
      updated.savings_rate = Math.max(
        0,
        Math.round(((updated.monthly_income - updated.monthly_expenses) / updated.monthly_income) * 100)
      );
    }
    setLocal(updated);
    onChange(updated);
  };

  const debtToIncome = local.monthly_income > 0
    ? Math.round((local.monthly_emi / local.monthly_income) * 100) : 0;
  const healthScore = Math.min(100, Math.max(0,
    local.savings_rate * 0.4 +
    Math.max(0, 100 - debtToIncome * 2) * 0.3 +
    Math.min(local.emergency_fund_months / 6, 1) * 100 * 0.3
  ));

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
      <h3 className="text-white mb-2">Your Financial Foundation</h3>
      <p className="mb-7" style={{ fontSize: "0.875rem" }}>
        Help us understand your current position. All data stays private and encrypted on your device.
      </p>

      <div className="grid grid-cols-2 gap-4 mb-6">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="label-overline block mb-2" style={{ fontSize: "0.65rem" }}>{f.label}</label>
            <input
              type="number"
              className="fintech-input"
              value={local[f.key as keyof FinancialFoundation] || ""}
              onChange={(e) => update(f.key as keyof FinancialFoundation, parseFloat(e.target.value) || 0)}
              min={0}
            />
          </div>
        ))}
      </div>

      {/* Savings rate slider */}
      <div className="mb-7">
        <div className="flex justify-between items-baseline mb-3">
          <label className="label-overline" style={{ fontSize: "0.65rem" }}>Monthly Savings Rate</label>
          <span className="text-xs text-slate-500">of monthly income saved</span>
        </div>
        <div className="text-3xl font-black mb-4" style={{ color: "#4EF2C2", letterSpacing: "-0.04em" }}>
          {local.savings_rate}%
        </div>
        <input
          type="range" min={0} max={70} step={1}
          value={local.savings_rate}
          onChange={(e) => update("savings_rate", parseInt(e.target.value))}
          className="w-full h-2 rounded-full appearance-none cursor-pointer"
          style={{ background: `linear-gradient(90deg, #4EF2C2 ${(local.savings_rate / 70) * 100}%, rgba(78,242,194,0.1) ${(local.savings_rate / 70) * 100}%)` }}
        />
        <div className="flex justify-between mt-2" style={{ fontSize: "0.72rem", color: "#475569" }}>
          <span>0%</span><span>35%</span><span>70%+</span>
        </div>
      </div>

      {/* Health stats */}
      <div className="grid grid-cols-3 gap-3 mb-8">
        {[
          { label: "Savings Rate",    value: `${local.savings_rate}%`,      good: local.savings_rate >= 20 },
          { label: "Debt-to-Income",  value: `${debtToIncome}%`,            good: debtToIncome <= 30 },
          { label: "Health Score",    value: `${Math.round(healthScore)}`,   good: healthScore >= 60 },
        ].map((s) => (
          <div key={s.label} className="glass-card p-3 text-center">
            <div className="text-xl font-black mb-1" style={{ color: s.good ? "#4EF2C2" : "#f97316", letterSpacing: "-0.03em" }}>
              {s.value}
            </div>
            <div style={{ fontSize: "0.7rem", color: "#64748b" }}>{s.label}</div>
          </div>
        ))}
      </div>

      <button
        className="btn-primary w-full"
        style={{ padding: "14px", fontSize: "0.95rem" }}
        onClick={onNext}
        disabled={local.monthly_income <= 0}
      >
        Financial Behavior →
      </button>
    </motion.div>
  );
}
