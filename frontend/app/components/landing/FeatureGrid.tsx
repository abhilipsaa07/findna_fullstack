"use client";
import { motion } from "framer-motion";

const features = [
  { icon: "🧬", title: "Behavioral DNA Score", desc: "Proprietary 0–100 score built from 47 behavioral signals across 6 financial dimensions.", tag: "Core Engine" },
  { icon: "⚡", title: "Real-Time Risk Detection", desc: "XGBoost ensemble detects hidden risk patterns before they manifest as financial losses.", tag: "ML Model" },
  { icon: "📈", title: "Wealth Trajectory Forecast", desc: "Monte Carlo simulation projects your wealth path across 3 behavioral scenarios.", tag: "Predictions" },
  { icon: "🎯", title: "Personalized Action Plans", desc: "AI generates immediate, 30-day, 90-day, and 1-year financial roadmaps unique to you.", tag: "AI Engine" },
  { icon: "🔄", title: "Live DNA Simulator", desc: "Adjust any financial variable and watch your DNA score recalculate in real-time.", tag: "Simulator" },
  { icon: "📄", title: "Investor-Grade PDF Report", desc: "Download a consulting-quality financial report you can share with advisors or investors.", tag: "Reports" },
];

export default function FeatureGrid() {
  return (
    <section id="features" className="py-32 grid-bg" style={{ background: "#071424" }}>
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="label-overline mb-5">Capabilities</div>
          <h2 className="text-white mb-5">
            Financial Intelligence,{" "}
            <span className="gradient-text">Redefined</span>
          </h2>
          <p className="text-slate-400 max-w-xl mx-auto" style={{ fontSize: "1.05rem" }}>
            Built on the same behavioral finance research used by top wealth management firms — now available to everyone.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07 }}
              className="glass-card glass-card-hover p-7"
            >
              <div className="flex items-start justify-between mb-5">
                <span className="text-3xl">{f.icon}</span>
                <span
                  className="text-xs px-2.5 py-1 rounded-full font-bold"
                  style={{ background: "rgba(78,242,194,0.08)", color: "#4EF2C2", border: "1px solid rgba(78,242,194,0.18)", letterSpacing: "0.04em" }}
                >
                  {f.tag}
                </span>
              </div>
              <h4 className="text-white mb-3">{f.title}</h4>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
