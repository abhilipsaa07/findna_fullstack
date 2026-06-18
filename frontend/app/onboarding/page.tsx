"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import StepIndicator from "@/app/components/onboarding/StepIndicator";
import Step1Foundation from "@/app/components/onboarding/Step1Foundation";
import Step2Behavioral from "@/app/components/onboarding/Step2Behavioral";
import Step3Crisis from "@/app/components/onboarding/Step3Crisis";
import Step4Spending from "@/app/components/onboarding/Step4Spending";
import Step5Generate from "@/app/components/onboarding/Step5Generate";
import type { DNAProfile } from "@/app/types";

const defaultProfile: DNAProfile = {
  foundation: {
    monthly_income: 75000,
    monthly_expenses: 45000,
    total_savings: 2000000,
    total_debt: 50000,
    monthly_emi: 8000,
    emergency_fund_months: 3,
    savings_rate: 20,
  },
  behavioral: {
    impulse_buying: 0,
    panic_selling: 0,
    expense_tracking: 0,
    consistent_investing: 0,
    comparison_shopping: 0,
    budget_adherence: 0,
    financial_planning: 0,
    debt_comfort: 0,
    lifestyle_inflation: 0,
    delayed_gratification: 0,
  },
  risk: {
    investment_horizon: "",
    age_group: "",
    dependents: 0,
    emergency_reserve: "",
    income_stability: "",
    job_type: "",
    past_investment_experience: "beginner",
    risk_tolerance: "",
    investment_frequency: "",
  },
  crisis: {
    market_crash: "",
    job_loss: "",
    medical_emergency: "",
    inflation_spike: "",
    recovery_speed: "",
  },
  spending: {
    dining_out_frequency: "weekly",
    subscription_count: 5,
    luxury_spending: 15,
    needs_vs_wants_ratio: 6,
    financial_goals_count: 2,
  },
};

export default function OnboardingPage() {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<DNAProfile>(defaultProfile);

  const updateProfile = <K extends keyof DNAProfile>(key: K, data: DNAProfile[K]) => {
    setProfile((prev) => ({ ...prev, [key]: data }));
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 hero-gradient grid-bg">
      <div className="fixed top-24 left-12 w-64 h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(78,242,194,0.05) 0%, transparent 70%)" }} />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-lg"
      >
        {/* Card */}
        <div
          className="glass-card"
          style={{
            padding: "36px 40px",
            boxShadow: "0 40px 80px rgba(0,0,0,0.5), 0 0 0 1px rgba(78,242,194,0.08)",
          }}
        >
          {/* Card header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-2.5">
              <div
                className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black"
                style={{ background: "linear-gradient(135deg, #4EF2C2, #00d4ff)", color: "#071424" }}
              >
                FD
              </div>
              <span className="text-white font-bold" style={{ fontSize: "0.9rem" }}>Financial Profile Setup</span>
            </div>
            <button
              className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-white transition-colors"
              style={{ background: "rgba(255,255,255,0.06)", fontSize: "0.85rem" }}
              onClick={() => window.history.back()}
            >
              ✕
            </button>
          </div>

          {step < 4 && <StepIndicator current={step} />}

          <AnimatePresence mode="wait">
            {step === 0 && (
              <Step1Foundation key="s1" data={profile.foundation} onChange={(d) => updateProfile("foundation", d)} onNext={() => setStep(1)} />
            )}
            {step === 1 && (
              <Step2Behavioral key="s2" data={profile.behavioral} onChange={(d) => updateProfile("behavioral", d)} onNext={() => setStep(2)} onBack={() => setStep(0)} />
            )}
            {step === 2 && (
              <Step3Crisis key="s3" crisis={profile.crisis} risk={profile.risk} onChangeCrisis={(d) => updateProfile("crisis", d)} onChangeRisk={(d) => updateProfile("risk", d)} onNext={() => setStep(3)} onBack={() => setStep(1)} />
            )}
            {step === 3 && (
              <Step4Spending key="s4" data={profile.spending} onChange={(d) => updateProfile("spending", d)} onNext={() => setStep(4)} onBack={() => setStep(2)} />
            )}
            {step === 4 && <Step5Generate key="s5" profile={profile} />}
          </AnimatePresence>
        </div>

        {/* Bottom progress bar */}
        {step < 4 && (
          <div className="progress-bar mt-4 mx-1">
            <div className="progress-fill" style={{ width: `${(step / 4) * 100}%` }} />
          </div>
        )}
      </motion.div>
    </div>
  );
}
