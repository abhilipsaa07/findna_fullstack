"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import DNAHelix from "./DNAHelix";

export default function HeroSection() {
  return (
    <section className="hero-gradient grid-bg min-h-screen flex items-center relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-32 left-8 w-80 h-80 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(78,242,194,0.06) 0%, transparent 70%)" }} />
      <div className="absolute bottom-24 right-12 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: "radial-gradient(circle, rgba(0,212,255,0.05) 0%, transparent 70%)" }} />

      <div className="max-w-7xl mx-auto px-8 w-full pt-28 pb-20 flex items-center justify-between gap-16">
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="flex-1 max-w-xl"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8"
            style={{
              background: "rgba(78,242,194,0.08)",
              border: "1px solid rgba(78,242,194,0.25)",
            }}
          >
            <span className="pulse-dot w-2 h-2 rounded-full inline-block" style={{ background: "#4EF2C2" }} />
            <span className="label-overline">Behavioral AI Engine v2.4</span>
          </motion.div>

          <h1 className="text-white mb-6">
            Understand Your{" "}
            <span style={{ color: "#4EF2C2" }} className="text-glow">Financial</span>
            {" "}Behavior First.
          </h1>

          <p className="text-slate-400 mb-10 max-w-md" style={{ fontSize: "1.1rem", lineHeight: 1.75 }}>
            FinDNA maps your spending psychology, risk tolerance, and financial impulses into a living behavioral profile — before they cost you.
          </p>

          <div className="flex items-center gap-4 flex-wrap">
            <Link href="/onboarding">
              <button className="btn-primary" style={{ padding: "15px 32px", fontSize: "0.95rem" }}>
                Generate My Financial DNA ↗
              </button>
            </Link>
            <button
              className="btn-secondary"
              style={{ padding: "14px 28px", fontSize: "0.95rem" }}
              onClick={() => document.getElementById("how-it-works")?.scrollIntoView({ behavior: "smooth" })}
            >
              ▷ See how it works
            </button>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center gap-10 mt-14 pt-10"
            style={{ borderTop: "1px solid rgba(78,242,194,0.09)" }}
          >
            {[
              { value: "50K+", label: "Profiles Analyzed" },
              { value: "94%", label: "Accuracy Rate" },
              { value: "₹2.4Cr", label: "Avg Wealth Unlocked" },
            ].map((stat) => (
              <div key={stat.label}>
                <div className="text-2xl font-black" style={{ color: "#4EF2C2", letterSpacing: "-0.03em" }}>
                  {stat.value}
                </div>
                <div className="text-slate-500 mt-1" style={{ fontSize: "0.78rem", letterSpacing: "0.02em" }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Right – DNA helix */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="flex-shrink-0 hidden lg:flex items-center justify-center"
        >
          <DNAHelix />
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span style={{ fontSize: "0.65rem", letterSpacing: "0.12em", color: "#334155" }}>SCROLL</span>
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity }}
          className="w-4 h-7 rounded-full border border-slate-700 flex items-start justify-center pt-1.5"
        >
          <div className="w-1 h-2 rounded-full bg-teal-400" />
        </motion.div>
      </motion.div>
    </section>
  );
}
