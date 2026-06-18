"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import type { Recommendation } from "@/app/types";

const TABS = [
  { key: "immediate", label: "Immediate", color: "#ef4444" },
  { key: "30_days",   label: "30 Days",   color: "#f59e0b" },
  { key: "90_days",   label: "90 Days",   color: "#00d4ff" },
  { key: "1_year",    label: "1 Year",    color: "#4EF2C2" },
] as const;

const impactColor: Record<string, string> = { high: "#ef4444", medium: "#f59e0b", low: "#4EF2C2" };

export default function RecommendationsPanel({ recommendations }: { recommendations: Recommendation[] }) {
  const [active, setActive] = useState("immediate");
  const filtered = recommendations.filter(r => r.timeframe === active);

  return (
    <div>
      <div className="flex gap-2 mb-7 flex-wrap">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className="px-4 py-2 rounded-full transition-all"
            style={{
              background: active === tab.key ? tab.color : "rgba(255,255,255,0.04)",
              color: active === tab.key ? "#071424" : "#64748b",
              border: `1px solid ${active === tab.key ? tab.color : "rgba(255,255,255,0.07)"}`,
              fontSize: "0.8rem",
              fontWeight: 700,
            }}
          >
            {tab.label}
            <span className="ml-1.5 opacity-60">({recommendations.filter(r => r.timeframe === tab.key).length})</span>
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-center py-10" style={{ fontSize: "0.875rem", color: "#475569" }}>No actions in this timeframe.</p>
        )}
        {filtered.map((rec, i) => (
          <motion.div
            key={rec.id}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.07 }}
            className="glass-card glass-card-hover p-5"
          >
            <div className="flex items-start justify-between gap-4 mb-3">
              <h4 className="text-white" style={{ fontSize: "0.9rem", lineHeight: 1.4 }}>{rec.title}</h4>
              <div className="flex items-center gap-2 flex-shrink-0">
                <span
                  className="px-2.5 py-1 rounded-full"
                  style={{ background: `${impactColor[rec.impact]}14`, color: impactColor[rec.impact], border: `1px solid ${impactColor[rec.impact]}28`, fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.06em" }}
                >
                  {rec.impact.toUpperCase()}
                </span>
                <span
                  className="px-2.5 py-1 rounded-full"
                  style={{ background: "rgba(78,242,194,0.07)", color: "#4EF2C2", border: "1px solid rgba(78,242,194,0.15)", fontSize: "0.67rem", fontWeight: 700, letterSpacing: "0.04em" }}
                >
                  {rec.category}
                </span>
              </div>
            </div>
            <p style={{ fontSize: "0.825rem", lineHeight: 1.7 }}>{rec.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
