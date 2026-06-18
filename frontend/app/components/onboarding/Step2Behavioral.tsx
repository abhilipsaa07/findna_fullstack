"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { BehavioralData } from "@/app/types";

interface Props {
  data: BehavioralData;
  onChange: (data: BehavioralData) => void;
  onNext: () => void;
  onBack: () => void;
}

const questions: { key: keyof BehavioralData; label: string }[] = [
  { key: "impulse_buying",        label: "I often make impulse purchases without planning." },
  { key: "panic_selling",         label: "I panic and sell investments during market downturns." },
  { key: "expense_tracking",      label: "I track my expenses regularly every month." },
  { key: "consistent_investing",  label: "I invest consistently every month without fail." },
  { key: "comparison_shopping",   label: "I always compare options before making purchases." },
  { key: "budget_adherence",      label: "I maintain and stick to a monthly budget." },
  { key: "financial_planning",    label: "I have clear written financial goals for the future." },
  { key: "debt_comfort",          label: "I am comfortable taking on debt for lifestyle purchases." },
  { key: "lifestyle_inflation",   label: "My spending increases every time my income increases." },
  { key: "delayed_gratification", label: "I prefer to delay gratification for larger future rewards." },
];

export default function Step2Behavioral({ data, onChange, onNext, onBack }: Props) {
  const [local, setLocal] = useState(data);

  const update = (key: keyof BehavioralData, val: number) => {
    const u = { ...local, [key]: val };
    setLocal(u); onChange(u);
  };

  const completed = Object.values(local).filter(v => v > 0).length;

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
      <h3 className="text-white mb-2">Investment Personality</h3>
      <p className="mb-2" style={{ fontSize: "0.875rem" }}>
        How you invest reveals deep behavioral patterns. Rate each statement honestly.
      </p>
      <div className="flex items-center gap-2 mb-6">
        <div className="progress-bar flex-1">
          <div className="progress-fill" style={{ width: `${(completed / questions.length) * 100}%` }} />
        </div>
        <span style={{ fontSize: "0.75rem", color: "#4EF2C2", fontWeight: 700, minWidth: 40 }}>
          {completed}/{questions.length}
        </span>
      </div>

      <div className="space-y-3 mb-7" style={{ maxHeight: "380px", overflowY: "auto", paddingRight: "4px" }}>
        {questions.map((q, idx) => (
          <div key={q.key} className="glass-card p-4">
            <p className="text-white mb-3" style={{ fontSize: "0.85rem", lineHeight: 1.55 }}>
              <span className="text-slate-500 mr-2" style={{ fontSize: "0.75rem" }}>{idx + 1}.</span>
              {q.label}
            </p>
            <div className="flex gap-2">
              {[1,2,3,4,5].map((val) => (
                <button
                  key={val}
                  onClick={() => update(q.key, val)}
                  className="flex-1 py-2 rounded-lg text-xs font-bold transition-all"
                  style={{
                    background: local[q.key] === val ? "linear-gradient(135deg, #4EF2C2, #2dd4aa)" : "rgba(255,255,255,0.04)",
                    color: local[q.key] === val ? "#071424" : "#64748b",
                    border: `1px solid ${local[q.key] === val ? "#4EF2C2" : "rgba(255,255,255,0.07)"}`,
                    transform: local[q.key] === val ? "scale(1.04)" : "scale(1)",
                  }}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="flex justify-between mt-2" style={{ fontSize: "0.65rem", color: "#475569" }}>
              <span>Strongly Disagree</span><span>Strongly Agree</span>
            </div>
          </div>
        ))}
      </div>

      <div className="flex gap-3">
        <button className="btn-secondary flex-1" style={{ padding: "13px" }} onClick={onBack}>← Back</button>
        <button
          className="btn-primary flex-1"
          style={{ padding: "13px", opacity: completed < 5 ? 0.45 : 1 }}
          onClick={onNext} disabled={completed < 5}
        >
          Crisis Behavior →
        </button>
      </div>
    </motion.div>
  );
}
