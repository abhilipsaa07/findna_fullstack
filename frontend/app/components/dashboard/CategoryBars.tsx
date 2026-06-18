"use client";
import { motion } from "framer-motion";
import type { DNAScore } from "@/app/types";

const CATEGORIES = [
  { key: "savings_discipline", label: "Savings Discipline",       icon: "💰" },
  { key: "risk_stability",     label: "Risk Stability",           icon: "🛡️" },
  { key: "expense_control",    label: "Expense Control",          icon: "📊" },
  { key: "stress_index",       label: "Stress Index",             icon: "🧘" },
  { key: "investment_behavior",label: "Investment Behavior",      icon: "📈" },
  { key: "spending_impulse",   label: "Spending Impulse Control", icon: "🎯" },
] as const;

function barColor(v: number) {
  if (v >= 70) return "#4EF2C2";
  if (v >= 50) return "#00d4ff";
  if (v >= 35) return "#f59e0b";
  return "#ef4444";
}

export default function CategoryBars({ score }: { score: DNAScore }) {
  return (
    <div className="space-y-5">
      {CATEGORIES.map((cat, i) => {
        const val = score[cat.key as keyof DNAScore] as number;
        const color = barColor(val);
        return (
          <motion.div
            key={cat.key}
            initial={{ opacity: 0, x: -14 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2.5">
                <span style={{ fontSize: "1rem" }}>{cat.icon}</span>
                <span style={{ fontSize: "0.875rem", color: "#cbd5e1", fontWeight: 500 }}>{cat.label}</span>
              </div>
              <span style={{ fontSize: "0.875rem", fontWeight: 800, color, letterSpacing: "-0.02em" }}>{val}</span>
            </div>
            <div className="progress-bar">
              <motion.div
                className="progress-fill rounded"
                initial={{ width: 0 }}
                animate={{ width: `${val}%` }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.07, ease: "easeOut" }}
                style={{ background: `linear-gradient(90deg, ${color}, ${color}88)` }}
              />
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
