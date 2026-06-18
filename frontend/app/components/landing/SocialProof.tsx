"use client";
import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "FinDNA identified my panic-selling pattern before it cost me another bear market. The behavioral insights are eerily accurate.",
    name: "Arjun Mehta",
    role: "Software Engineer, Bangalore",
    score: 74,
  },
  {
    quote: "I thought I was disciplined with money. Turns out my impulse spending was masking a deeper savings problem. FinDNA showed me the data.",
    name: "Priya Sharma",
    role: "Product Manager, Mumbai",
    score: 61,
  },
  {
    quote: "The wealth trajectory simulator helped me understand I needed to increase my SIP by just ₹3,000 to retire 4 years earlier.",
    name: "Vikram Nair",
    role: "Entrepreneur, Delhi",
    score: 83,
  },
];

export default function SocialProof() {
  return (
    <section className="py-32" style={{ background: "linear-gradient(180deg, #071424 0%, #0a1a2e 100%)" }}>
      <div className="max-w-6xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="label-overline mb-5">Impact</div>
          <h2 className="text-white">Real People. Real Results.</h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-8 flex flex-col"
            >
              <div className="flex items-center gap-1 mb-5">
                {[...Array(5)].map((_, s) => (
                  <span key={s} style={{ color: "#4EF2C2", fontSize: 13 }}>★</span>
                ))}
              </div>
              <p className="flex-1 mb-7" style={{ fontSize: "0.925rem", lineHeight: 1.75, color: "#cbd5e1", fontStyle: "italic" }}>
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="flex items-center justify-between pt-5" style={{ borderTop: "1px solid rgba(78,242,194,0.08)" }}>
                <div>
                  <div className="text-white font-bold" style={{ fontSize: "0.9rem" }}>{t.name}</div>
                  <div className="text-slate-500 mt-1" style={{ fontSize: "0.78rem" }}>{t.role}</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-black" style={{ color: "#4EF2C2", letterSpacing: "-0.03em" }}>{t.score}</div>
                  <div className="text-slate-500 mt-0.5" style={{ fontSize: "0.7rem", letterSpacing: "0.05em" }}>DNA SCORE</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Investors */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-24 text-center"
        >
          <div className="label-overline mb-10" style={{ color: "#334155" }}>Backed By Investors &amp; Accelerators</div>
          <div className="flex items-center justify-center gap-14 flex-wrap">
            {["Y Combinator", "Google Startup", "Sequoia Surge", "Fintech Futures"].map((inv) => (
              <div key={inv} className="text-slate-600 font-bold text-sm tracking-widest">{inv}</div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
