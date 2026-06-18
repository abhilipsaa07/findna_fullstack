"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { CrisisResponse, RiskProfile } from "@/app/types";

interface Props {
  crisis: CrisisResponse;
  risk: RiskProfile;
  onChangeCrisis: (data: CrisisResponse) => void;
  onChangeRisk: (data: RiskProfile) => void;
  onNext: () => void;
  onBack: () => void;
}

const marketReactions = [
  { value: "panic_sell", icon: "😱", label: "Panic Sell", desc: "Exit immediately to cut losses" },
  { value: "hold_steady", icon: "🧘", label: "Hold Steady", desc: "Wait for recovery" },
  { value: "partial_sell", icon: "🤔", label: "Partial Sell", desc: "Reduce exposure cautiously" },
  { value: "buy_dip", icon: "💪", label: "Buy the Dip", desc: "Invest more at lower prices" },
];

const recoveryOptions = [
  { value: "weeks", icon: "🐢", label: "Weeks" },
  { value: "days", icon: "🚶", label: "Days" },
  { value: "hours", icon: "⚡", label: "Hours" },
];

const riskToleranceOptions = [
  { value: "conservative", icon: "🛡️", label: "Conservative", desc: "FDs, Bonds, Gold" },
  { value: "balanced", icon: "⚖️", label: "Balanced", desc: "Mutual Funds, Hybrid" },
  { value: "aggressive", icon: "🚀", label: "Aggressive", desc: "Stocks, Crypto, Options" },
];

const investmentFrequency = [
  { value: "rarely", icon: "😐", label: "Rarely / Never" },
  { value: "occasionally", icon: "🔄", label: "Occasionally" },
  { value: "regular_sip", icon: "📅", label: "Regular SIP" },
];

export default function Step3Crisis({ crisis, risk, onChangeCrisis, onChangeRisk, onNext, onBack }: Props) {
  const [localCrisis, setLocalCrisis] = useState(crisis);
  const [localRisk, setLocalRisk] = useState(risk);

  const updateCrisis = (key: keyof CrisisResponse, value: string) => {
    const updated = { ...localCrisis, [key]: value };
    setLocalCrisis(updated);
    onChangeCrisis(updated);
  };

  const updateRisk = (key: keyof RiskProfile, value: string | number) => {
    const updated = { ...localRisk, [key]: value };
    setLocalRisk(updated);
    onChangeRisk(updated);
  };

  const canProceed = localCrisis.market_crash && localCrisis.recovery_speed && localRisk.risk_tolerance;

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -30 }}
      transition={{ duration: 0.4 }}
    >
      <h2 className="text-2xl font-black text-white mb-1">When Markets Crash…</h2>
      <p className="text-slate-400 text-sm mb-6">
        Your instinctive reaction during a market downturn is one of the most powerful predictors of financial behavior.
      </p>

      <div className="space-y-6 mb-6 max-h-[420px] overflow-y-auto pr-1">
        {/* Market crash reaction */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            Your Reaction During a 30% Market Drop
          </div>
          <div className="grid grid-cols-2 gap-3">
            {marketReactions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateCrisis("market_crash", opt.value)}
                className="glass-card glass-card-hover p-4 text-left transition-all"
                style={{
                  borderColor: localCrisis.market_crash === opt.value
                    ? "#4EF2C2"
                    : "rgba(78,242,194,0.1)",
                  background: localCrisis.market_crash === opt.value
                    ? "rgba(78,242,194,0.08)"
                    : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="text-2xl mb-2">{opt.icon}</div>
                <div className="text-sm font-bold text-white">{opt.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Risk Tolerance */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            Risk Tolerance
          </div>
          <div className="grid grid-cols-3 gap-3">
            {riskToleranceOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateRisk("risk_tolerance", opt.value)}
                className="glass-card glass-card-hover p-4 text-center transition-all"
                style={{
                  borderColor: localRisk.risk_tolerance === opt.value ? "#4EF2C2" : "rgba(78,242,194,0.1)",
                  background: localRisk.risk_tolerance === opt.value ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="text-2xl mb-2">{opt.icon}</div>
                <div className="text-xs font-bold text-white">{opt.label}</div>
                <div className="text-xs text-slate-500 mt-0.5">{opt.desc}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Investment Frequency */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            Investment Frequency
          </div>
          <div className="grid grid-cols-3 gap-3">
            {investmentFrequency.map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateRisk("investment_frequency", opt.value)}
                className="glass-card glass-card-hover p-4 text-center transition-all"
                style={{
                  borderColor: localRisk.investment_frequency === opt.value ? "#4EF2C2" : "rgba(78,242,194,0.1)",
                  background: localRisk.investment_frequency === opt.value ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="text-2xl mb-2">{opt.icon}</div>
                <div className="text-xs font-bold text-white">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Recovery speed */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            How Quickly Do You Typically Recover From a Financial Setback?
          </div>
          <div className="grid grid-cols-3 gap-3">
            {recoveryOptions.map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateCrisis("recovery_speed", opt.value)}
                className="glass-card glass-card-hover p-4 text-center transition-all"
                style={{
                  borderColor: localCrisis.recovery_speed === opt.value ? "#4EF2C2" : "rgba(78,242,194,0.1)",
                  background: localCrisis.recovery_speed === opt.value ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                <div className="text-2xl mb-2">{opt.icon}</div>
                <div className="text-xs font-bold text-white">{opt.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Investment horizon */}
        <div>
          <div className="text-xs font-bold tracking-widest uppercase text-slate-400 mb-3">
            Investment Horizon
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { value: "short", label: "< 3 Years" },
              { value: "medium", label: "3–7 Years" },
              { value: "long", label: "7+ Years" },
            ].map((opt) => (
              <button
                key={opt.value}
                onClick={() => updateRisk("investment_horizon", opt.value)}
                className="glass-card glass-card-hover py-3 text-center transition-all text-sm font-bold"
                style={{
                  color: localRisk.investment_horizon === opt.value ? "#4EF2C2" : "#6b7280",
                  borderColor: localRisk.investment_horizon === opt.value ? "#4EF2C2" : "rgba(78,242,194,0.1)",
                  background: localRisk.investment_horizon === opt.value ? "rgba(78,242,194,0.08)" : "rgba(255,255,255,0.03)",
                }}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button className="btn-secondary flex-1 py-4" onClick={onBack}>← Back</button>
        <button
          className="btn-primary flex-1 py-4"
          onClick={onNext}
          disabled={!canProceed}
          style={{ opacity: canProceed ? 1 : 0.5 }}
        >
          Spending Habits →
        </button>
      </div>
    </motion.div>
  );
}
