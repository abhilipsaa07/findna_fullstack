"use client";
import { motion } from "framer-motion";
import type { BehavioralInsight } from "@/app/types";

const typeConfig = {
  positive: { border: "#4EF2C2", bg: "rgba(78,242,194,0.05)"  },
  warning:  { border: "#f59e0b", bg: "rgba(245,158,11,0.05)"  },
  critical: { border: "#ef4444", bg: "rgba(239,68,68,0.05)"   },
  info:     { border: "#00d4ff", bg: "rgba(0,212,255,0.05)"   },
};

export default function InsightsPanel({ insights }: { insights: BehavioralInsight[] }) {
  return (
    <div className="space-y-4">
      {insights.map((insight, i) => {
        const cfg = typeConfig[insight.type];
        return (
          <motion.div
            key={insight.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl p-5"
            style={{ background: cfg.bg, border: `1px solid ${cfg.border}28` }}
          >
            <div className="flex items-start gap-4">
              <span style={{ fontSize: "1.4rem", lineHeight: 1, flexShrink: 0, marginTop: 2 }}>{insight.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-white font-semibold mb-2" style={{ fontSize: "0.9rem", lineHeight: 1.45 }}>
                  {insight.title}
                </p>
                <p className="mb-4" style={{ fontSize: "0.825rem", lineHeight: 1.7 }}>
                  {insight.description}
                </p>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1.5">
                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>Confidence:</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: cfg.border }}>{insight.confidence}%</span>
                  </div>
                  <div className="w-px h-3 bg-slate-700" />
                  <div className="flex items-center gap-1.5">
                    <span style={{ fontSize: "0.7rem", color: "#64748b" }}>Weight:</span>
                    <span style={{ fontSize: "0.78rem", fontWeight: 700, color: cfg.border }}>{insight.weight}%</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
