"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import type { DNAProfile, DNAScore } from "@/app/types";
import { calculateDNAScore } from "@/lib/dna-engine";
import ScoreRing from "./ScoreRing";

interface Props {
  profile: DNAProfile;
  originalScore: DNAScore;
}

export default function SimulatorPanel({ profile, originalScore }: Props) {
  const [sim, setSim] = useState({
    monthly_income: profile.foundation.monthly_income,
    monthly_expenses: profile.foundation.monthly_expenses,
    savings_rate: profile.foundation.savings_rate,
    total_debt: profile.foundation.total_debt,
    emergency_fund_months: profile.foundation.emergency_fund_months,
    risk_tolerance: profile.risk.risk_tolerance,
  });

  const [simScore, setSimScore] = useState<DNAScore>(originalScore);

  useEffect(() => {
    const updated: DNAProfile = {
      ...profile,
      foundation: {
        ...profile.foundation,
        monthly_income: sim.monthly_income,
        monthly_expenses: sim.monthly_expenses,
        savings_rate: sim.savings_rate,
        total_debt: sim.total_debt,
        emergency_fund_months: sim.emergency_fund_months,
      },
      risk: { ...profile.risk, risk_tolerance: sim.risk_tolerance },
    };
    setSimScore(calculateDNAScore(updated));
  }, [sim, profile]);

  const diff = simScore.overall - originalScore.overall;

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Controls */}
      <div className="space-y-5">
        <h3 className="text-sm font-bold text-white mb-2">Adjust Parameters</h3>

        {[
          { key: "monthly_income", label: "Monthly Income (₹)", min: 10000, max: 500000, step: 5000 },
          { key: "monthly_expenses", label: "Monthly Expenses (₹)", min: 5000, max: 400000, step: 5000 },
          { key: "savings_rate", label: "Savings Rate (%)", min: 0, max: 70, step: 1 },
          { key: "total_debt", label: "Total Debt (₹)", min: 0, max: 5000000, step: 50000 },
          { key: "emergency_fund_months", label: "Emergency Fund (months)", min: 0, max: 24, step: 1 },
        ].map((field) => (
          <div key={field.key}>
            <div className="flex justify-between mb-1.5">
              <label className="text-xs text-slate-400 font-medium">{field.label}</label>
              <span className="text-xs font-black" style={{ color: "#4EF2C2" }}>
                {field.key === "savings_rate" || field.key === "emergency_fund_months"
                  ? sim[field.key as keyof typeof sim]
                  : `₹${Number(sim[field.key as keyof typeof sim]).toLocaleString()}`}
              </span>
            </div>
            <input
              type="range"
              min={field.min} max={field.max} step={field.step}
              value={Number(sim[field.key as keyof typeof sim])}
              onChange={(e) => setSim((s) => ({ ...s, [field.key]: parseFloat(e.target.value) }))}
              className="w-full h-1.5 rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(90deg, #4EF2C2 ${((Number(sim[field.key as keyof typeof sim]) - field.min) / (field.max - field.min)) * 100}%, rgba(78,242,194,0.1) ${((Number(sim[field.key as keyof typeof sim]) - field.min) / (field.max - field.min)) * 100}%)`,
              }}
            />
          </div>
        ))}
      </div>

      {/* Score comparison */}
      <div className="flex flex-col items-center justify-center gap-6">
        <div className="grid grid-cols-2 gap-8">
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-3 uppercase tracking-wider font-bold">Current</div>
            <ScoreRing score={originalScore.overall} size={130} strokeWidth={8} showLabel={false} />
          </div>
          <div className="text-center">
            <div className="text-xs text-slate-500 mb-3 uppercase tracking-wider font-bold">Simulated</div>
            <ScoreRing score={simScore.overall} size={130} strokeWidth={8} showLabel={false} />
          </div>
        </div>

        {/* Delta */}
        <motion.div
          key={diff}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card px-8 py-4 text-center"
        >
          <div
            className="text-3xl font-black"
            style={{ color: diff > 0 ? "#4EF2C2" : diff < 0 ? "#ef4444" : "#6b7280" }}
          >
            {diff > 0 ? "+" : ""}{diff} pts
          </div>
          <div className="text-xs text-slate-500 mt-1">Score Change</div>
        </motion.div>

        <button
          className="btn-secondary text-sm py-2 px-5 w-full"
          onClick={() => setSim({
            monthly_income: profile.foundation.monthly_income,
            monthly_expenses: profile.foundation.monthly_expenses,
            savings_rate: profile.foundation.savings_rate,
            total_debt: profile.foundation.total_debt,
            emergency_fund_months: profile.foundation.emergency_fund_months,
            risk_tolerance: profile.risk.risk_tolerance,
          })}
        >
          Reset to Original
        </button>
      </div>
    </div>
  );
}
