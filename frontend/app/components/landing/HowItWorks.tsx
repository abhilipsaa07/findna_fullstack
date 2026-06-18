"use client";
import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Financial Foundation", desc: "Input your income, expenses, savings and debt. We calculate your real financial health score in real-time.", icon: "🏦" },
  { num: "02", title: "Behavioral Assessment", desc: "20 behavioral questions reveal your hidden money psychology — impulse triggers, discipline patterns, and stress responses.", icon: "🧠" },
  { num: "03", title: "Risk DNA Mapping", desc: "How you respond to crises, market volatility, and financial stress defines your true risk profile.", icon: "📊" },
  { num: "04", title: "AI Analysis", desc: "Our ensemble ML model processes 47 behavioral signals to generate your unique Financial DNA Score.", icon: "⚡" },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-32" style={{ background: "linear-gradient(180deg, #071424 0%, #0a1a2e 50%, #071424 100%)" }}>
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="label-overline mb-5">The Process</div>
          <h2 className="text-white mb-5">How Financial DNA Works</h2>
          <p className="text-slate-400 max-w-lg mx-auto" style={{ fontSize: "1.05rem" }}>
            A four-step behavioral intelligence protocol that maps your complete financial personality in under 7 minutes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-7 relative"
            >
              {i < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 -right-3 z-10 text-slate-700 text-base">→</div>
              )}
              <div className="text-3xl mb-5">{step.icon}</div>
              <div className="label-overline mb-3" style={{ opacity: 0.5 }}>Step {step.num}</div>
              <h4 className="text-white mb-3">{step.title}</h4>
              <p style={{ fontSize: "0.875rem", lineHeight: 1.7 }}>{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
