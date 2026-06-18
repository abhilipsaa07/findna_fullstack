"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import ScoreRing from "@/app/components/dashboard/ScoreRing";
import CategoryBars from "@/app/components/dashboard/CategoryBars";
import InsightsPanel from "@/app/components/dashboard/InsightsPanel";
import RecommendationsPanel from "@/app/components/dashboard/RecommendationsPanel";
import WealthChart from "@/app/components/dashboard/WealthChart";
import SimulatorPanel from "@/app/components/dashboard/SimulatorPanel";
import type { DNAScore, BehavioralInsight, Recommendation, WealthProjection, DNAProfile } from "@/app/types";
import { getDNACategory, formatCurrency } from "@/lib/utils";

const MOCK_SCORE: DNAScore = {
  overall: 47,
  savings_discipline: 52,
  risk_stability: 35,
  expense_control: 61,
  stress_index: 68,
  investment_behavior: 42,
  spending_impulse: 38,
  category: "Developing",
  percentile: 43,
};

const TABS = ["Overview", "Insights", "Recommendations", "Predictions", "Simulator"];

export default function DashboardPage() {
  const [score, setScore] = useState<DNAScore>(MOCK_SCORE);
  const [insights, setInsights] = useState<BehavioralInsight[]>([]);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [projections, setProjections] = useState<WealthProjection[]>([]);
  const [profile, setProfile] = useState<DNAProfile | null>(null);
  const [activeTab, setActiveTab] = useState("Overview");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const s  = localStorage.getItem("findna_score");
    const i  = localStorage.getItem("findna_insights");
    const r  = localStorage.getItem("findna_recommendations");
    const p  = localStorage.getItem("findna_projections");
    const pr = localStorage.getItem("findna_profile");
    if (s)  setScore(JSON.parse(s));
    if (i)  setInsights(JSON.parse(i));
    if (r)  setRecommendations(JSON.parse(r));
    if (p)  setProjections(JSON.parse(p));
    if (pr) setProfile(JSON.parse(pr));
    setLoaded(true);
  }, []);

  const category = getDNACategory(score.overall);

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#071424" }}>
        <div className="spinner" />
      </div>
    );
  }

  return (
    <div className="min-h-screen grid-bg" style={{ background: "#071424" }}>
      {/* Nav */}
      <div
        className="sticky top-0 z-40 flex items-center justify-between px-8 py-4"
        style={{ background: "rgba(7,20,36,0.92)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(78,242,194,0.07)" }}
      >
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black"
            style={{ background: "linear-gradient(135deg, #4EF2C2, #00d4ff)", color: "#071424" }}>FD</div>
          <span className="text-white font-bold" style={{ fontSize: "0.9rem" }}>FinDNA</span>
        </Link>

        <div className="flex items-center gap-1">
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className="px-3.5 py-1.5 rounded-lg transition-all"
              style={{
                background: activeTab === tab ? "rgba(78,242,194,0.1)" : "transparent",
                color: activeTab === tab ? "#4EF2C2" : "#64748b",
                border: `1px solid ${activeTab === tab ? "rgba(78,242,194,0.2)" : "transparent"}`,
                fontSize: "0.8rem",
                fontWeight: 600,
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          <Link href="/onboarding">
            <button className="btn-secondary" style={{ padding: "8px 16px", fontSize: "0.8rem" }}>Retake</button>
          </Link>
          <button
            className="btn-primary"
            style={{ padding: "8px 16px", fontSize: "0.8rem" }}
            onClick={() => alert("PDF export — connect backend in production.")}
          >
            Export PDF ↗
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-8 py-10">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-start justify-between mb-10 gap-4"
        >
          <div>
            <div className="label-overline mb-3">Financial DNA Report</div>
            <h2 className="text-white mb-2">Your Behavioral Profile</h2>
            <p style={{ fontSize: "0.875rem" }}>
              Analysis based on 47 behavioral signals &bull; Generated{" "}
              {new Date().toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
            </p>
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full flex-shrink-0"
            style={{
              background: `${category.color}12`,
              border: `1px solid ${category.color}28`,
              color: category.color,
            }}
          >
            <span className="pulse-dot w-1.5 h-1.5 rounded-full inline-block" style={{ background: category.color }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 700 }}>{category.label} — {score.percentile}th percentile</span>
          </div>
        </motion.div>

        {/* ── OVERVIEW ── */}
        {activeTab === "Overview" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Score ring card */}
              <div className="glass-card p-8 flex flex-col items-center">
                <div className="label-overline mb-6">Financial DNA Score</div>
                <ScoreRing score={score.overall} />
                <div className="mt-6 text-center space-y-1">
                  <p style={{ fontSize: "0.875rem", color: "#cbd5e1" }}>
                    Better than{" "}
                    <span className="font-black" style={{ color: "#4EF2C2" }}>{score.percentile}%</span>{" "}
                    of users
                  </p>
                  <p style={{ fontSize: "0.8rem", color: "#64748b" }}>{category.description}</p>
                </div>
              </div>

              {/* Category bars */}
              <div className="glass-card p-8 lg:col-span-2">
                <div className="label-overline mb-6">Score Breakdown</div>
                <CategoryBars score={score} />
              </div>
            </div>

            {/* Quick stats */}
            {profile && (
              <div className="glass-card p-7 grid grid-cols-2 sm:grid-cols-4 gap-6">
                {[
                  { label: "Monthly Income",  value: formatCurrency(profile.foundation.monthly_income),  icon: "💼", good: true },
                  { label: "Savings Rate",    value: `${profile.foundation.savings_rate}%`,              icon: "💰", good: profile.foundation.savings_rate >= 20 },
                  { label: "Total Savings",   value: formatCurrency(profile.foundation.total_savings),   icon: "🏦", good: true },
                  { label: "Debt Load",       value: formatCurrency(profile.foundation.total_debt),      icon: "📋", good: profile.foundation.total_debt <= 500000 },
                ].map((s) => (
                  <div key={s.label} className="text-center">
                    <div className="text-2xl mb-3">{s.icon}</div>
                    <div className="text-xl font-black mb-1.5" style={{ color: s.good ? "#4EF2C2" : "#f97316", letterSpacing: "-0.03em" }}>{s.value}</div>
                    <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Insights preview */}
            {insights.length > 0 && (
              <div className="glass-card p-8">
                <div className="flex items-center justify-between mb-6">
                  <div className="label-overline">Key Insights</div>
                  <button
                    style={{ fontSize: "0.8rem", color: "#4EF2C2", fontWeight: 700 }}
                    onClick={() => setActiveTab("Insights")}
                  >
                    View All →
                  </button>
                </div>
                <InsightsPanel insights={insights.slice(0, 3)} />
              </div>
            )}
          </motion.div>
        )}

        {/* ── INSIGHTS ── */}
        {activeTab === "Insights" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="glass-card p-8">
              <div className="label-overline mb-6">Behavioral Intelligence Report</div>
              {insights.length === 0 ? (
                <div className="text-center py-16 space-y-4">
                  <p className="text-slate-500">No insights generated yet.</p>
                  <Link href="/onboarding"><button className="btn-primary">Complete Analysis →</button></Link>
                </div>
              ) : <InsightsPanel insights={insights} />}
            </div>
          </motion.div>
        )}

        {/* ── RECOMMENDATIONS ── */}
        {activeTab === "Recommendations" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="glass-card p-8">
              <div className="label-overline mb-6">AI-Generated Action Plan</div>
              {recommendations.length === 0 ? (
                <div className="text-center py-16">
                  <Link href="/onboarding"><button className="btn-primary">Complete Analysis →</button></Link>
                </div>
              ) : <RecommendationsPanel recommendations={recommendations} />}
            </div>
          </motion.div>
        )}

        {/* ── PREDICTIONS ── */}
        {activeTab === "Predictions" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
            <div className="glass-card p-8">
              <div className="label-overline mb-2">Wealth Growth Forecast</div>
              <p className="mb-8" style={{ fontSize: "0.875rem" }}>24-month projection across 3 behavioral scenarios</p>
              {projections.length > 0 ? <WealthChart data={projections} /> : (
                <div className="text-center py-16">
                  <Link href="/onboarding"><button className="btn-primary">Complete Analysis →</button></Link>
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {[
                { label: "If you do nothing",  score: Math.max(0, score.overall - 5),   trend: "↓", color: "#ef4444" },
                { label: "With optimization",  score: Math.min(100, score.overall + 12), trend: "↑", color: "#00d4ff" },
                { label: "Full potential",     score: Math.min(100, score.overall + 25), trend: "↑↑", color: "#4EF2C2" },
              ].map((s) => (
                <div key={s.label} className="glass-card p-7 text-center">
                  <p className="text-slate-500 mb-4" style={{ fontSize: "0.8rem" }}>{s.label}</p>
                  <div className="text-5xl font-black mb-2" style={{ color: s.color, letterSpacing: "-0.04em" }}>{s.score}</div>
                  <div style={{ fontSize: "0.78rem", color: s.color, fontWeight: 700 }}>{s.trend} DNA Score</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* ── SIMULATOR ── */}
        {activeTab === "Simulator" && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="glass-card p-8">
              <div className="label-overline mb-2">DNA Simulator</div>
              <p className="mb-8" style={{ fontSize: "0.875rem" }}>
                Adjust financial parameters and watch your DNA score recalculate in real-time.
              </p>
              {profile ? <SimulatorPanel profile={profile} originalScore={score} /> : (
                <div className="text-center py-16">
                  <Link href="/onboarding"><button className="btn-primary">Complete Analysis →</button></Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
