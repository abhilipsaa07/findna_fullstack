"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { SpendingHabits } from "@/app/types";

interface Props {
  data: SpendingHabits;
  onChange: (data: SpendingHabits) => void;
  onNext: () => void;
  onBack: () => void;
}

export default function Step4Spending({ data, onChange, onNext, onBack }: Props) {
  const [local, setLocal] = useState(data);

  const update = <K extends keyof SpendingHabits>(key: K, value: SpendingHabits[K]) => {
    const updated = { ...local, [key]: value };
    setLocal(updated);
    onChange(updated);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-black text-white mb-1">Spending Habits</h2>
      <p className="text-slate-400 text-sm mb-6">
        How you spend money reveals your true financial priorities.
      </p>

      <div className="space-y-5 mb-8">
        {/* Dining out */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            Dining Out Frequency
          </div>
          <div className="grid grid-cols-4 gap-2">
            {[
              { v: "never", l: "Never", i: "🏠" },
              { v: "weekly", l: "Weekly", i: "🍽️" },
              { v: "daily", l: "Daily", i: "🍕" },
              { v: "multiple_daily", l: "Multiple/day", i: "🔥" },
            ].map((opt) => (
              <button
                key={opt.v}
                onClick={() => update("dining_out_frequency", opt.v)}
                className="glass-card glass-card-hover py-3 text-center transition-all"
                style={{
                  borderColor: local.dining_out_frequency === opt.v ? "#4EF2C2" : "rgba(78,242,194,0.08)",
                  background: local.dining_out_frequency === opt.v ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="text-xl mb-1">{opt.i}</div>
                <div className="text-xs font-bold" style={{ color: local.dining_out_frequency === opt.v ? "#4EF2C2" : "#6b7280" }}>
                  {opt.l}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Subscription count */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400">
              Active Subscriptions Count
            </label>
            <span className="text-2xl font-black" style={{ color: "#4EF2C2" }}>{local.subscription_count}</span>
          </div>
          <input
            type="range" min={0} max={20} step={1}
            value={local.subscription_count}
            onChange={(e) => update("subscription_count", parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(90deg, #4EF2C2 ${(local.subscription_count / 20) * 100}%, rgba(78,242,194,0.12) ${(local.subscription_count / 20) * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1"><span>0</span><span>10</span><span>20+</span></div>
        </div>

        {/* Luxury spending */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400">
              Luxury / Non-essential Spending (% of income)
            </label>
            <span className="text-2xl font-black" style={{ color: local.luxury_spending > 30 ? "#f97316" : "#4EF2C2" }}>
              {local.luxury_spending}%
            </span>
          </div>
          <input
            type="range" min={0} max={60} step={5}
            value={local.luxury_spending}
            onChange={(e) => update("luxury_spending", parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(90deg, ${local.luxury_spending > 30 ? "#f97316" : "#4EF2C2"} ${(local.luxury_spending / 60) * 100}%, rgba(78,242,194,0.12) ${(local.luxury_spending / 60) * 100}%)`,
            }}
          />
        </div>

        {/* Needs vs wants */}
        <div>
          <div className="flex justify-between mb-2">
            <label className="text-xs font-bold tracking-widest uppercase text-slate-400">
              Needs vs Wants Awareness (1–10)
            </label>
            <span className="text-2xl font-black" style={{ color: "#4EF2C2" }}>{local.needs_vs_wants_ratio}/10</span>
          </div>
          <input
            type="range" min={1} max={10} step={1}
            value={local.needs_vs_wants_ratio}
            onChange={(e) => update("needs_vs_wants_ratio", parseInt(e.target.value))}
            className="w-full h-2 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(90deg, #4EF2C2 ${(local.needs_vs_wants_ratio / 10) * 100}%, rgba(78,242,194,0.12) ${(local.needs_vs_wants_ratio / 10) * 100}%)`,
            }}
          />
          <div className="flex justify-between text-xs text-slate-600 mt-1">
            <span>Impulsive</span><span>Highly Aware</span>
          </div>
        </div>

        {/* Financial goals */}
        <div>
          <label className="text-xs font-bold tracking-widest uppercase text-slate-400 block mb-2">
            Number of Active Financial Goals
          </label>
          <div className="grid grid-cols-5 gap-2">
            {[0, 1, 2, 3, 5].map((n) => (
              <button
                key={n}
                onClick={() => update("financial_goals_count", n)}
                className="glass-card glass-card-hover py-3 text-center font-black transition-all text-lg"
                style={{
                  color: local.financial_goals_count === n ? "#4EF2C2" : "#4a5568",
                  borderColor: local.financial_goals_count === n ? "#4EF2C2" : "rgba(78,242,194,0.08)",
                  background: local.financial_goals_count === n ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                {n === 5 ? "5+" : n}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="btn-secondary flex-1 py-4" onClick={onBack}>← Back</button>
        <button className="btn-primary flex-1 py-4" onClick={onNext}>
          Generate DNA →
        </button>
      </div>
    </motion.div>
  );
}
