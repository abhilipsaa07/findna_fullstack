"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useRouter } from "next/navigation";
import type { DNAProfile } from "@/app/types";
import { analyzeProfile } from "@/lib/api";

interface Props { profile: DNAProfile }

const STEPS = [
  { label: "Analyzing financial foundation…",   ms: 700  },
  { label: "Processing behavioral responses…",  ms: 900  },
  { label: "Mapping risk profile…",             ms: 700  },
  { label: "Running ensemble ML model…",        ms: 1000 },
  { label: "Generating behavioral insights…",   ms: 800  },
  { label: "Building wealth projections…",      ms: 700  },
  { label: "Compiling Financial DNA report…",   ms: 500  },
];

export default function Step5Generate({ profile }: Props) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [source, setSource] = useState<"backend" | "local" | null>(null);

  useEffect(() => {
    let elapsed = 0;
    const total = STEPS.reduce((s, x) => s + x.ms, 0);
    const timers: ReturnType<typeof setTimeout>[] = [];

    STEPS.forEach((s, i) => {
      timers.push(setTimeout(() => {
        setStep(i);
        setProgress(Math.round(((elapsed + s.ms) / total) * 95));
        elapsed += s.ms;
      }, elapsed));
    });

    // Fire API call in parallel
    analyzeProfile(profile).then((result) => {
      localStorage.setItem("findna_score",           JSON.stringify(result.score));
      localStorage.setItem("findna_insights",        JSON.stringify(result.insights));
      localStorage.setItem("findna_recommendations", JSON.stringify(result.recommendations));
      localStorage.setItem("findna_projections",     JSON.stringify(result.projections));
      localStorage.setItem("findna_profile",         JSON.stringify(profile));
      if (result.analysis_id) localStorage.setItem("findna_analysis_id", result.analysis_id);
      setSource(result.source);
    });

    // Finish animation after all steps
    timers.push(setTimeout(() => {
      setProgress(100);
      setDone(true);
    }, total + 300));

    timers.push(setTimeout(() => router.push("/dashboard"), total + 1500));

    return () => timers.forEach(clearTimeout);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-6">
      {/* Progress ring */}
      <div className="relative w-44 h-44 mb-8">
        <svg className="w-full h-full score-ring" viewBox="0 0 180 180">
          <circle cx="90" cy="90" r="76" fill="none" stroke="rgba(78,242,194,0.07)" strokeWidth="8" />
          <motion.circle
            cx="90" cy="90" r="76" fill="none"
            stroke="url(#genGrad)" strokeWidth="8" strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 76}`}
            initial={{ strokeDashoffset: 2 * Math.PI * 76 }}
            animate={{ strokeDashoffset: (1 - progress / 100) * 2 * Math.PI * 76 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="genGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4EF2C2" /><stop offset="100%" stopColor="#00d4ff" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {done ? (
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 220 }} className="text-4xl">🧬</motion.div>
          ) : (
            <>
              <div className="text-3xl font-black" style={{ color: "#4EF2C2", letterSpacing: "-0.04em" }}>{progress}%</div>
              <div className="text-slate-500 mt-1" style={{ fontSize: "0.72rem" }}>Analyzing</div>
            </>
          )}
        </div>
      </div>

      <h3 className="text-white text-center mb-2">{done ? "DNA Decoded!" : "Decoding Financial DNA…"}</h3>
      <p className="text-center mb-2" style={{ fontSize: "0.875rem", maxWidth: 280 }}>
        {done
          ? "Your complete behavioral financial profile is ready."
          : "AI is analyzing 47 behavioral signals across 6 dimensions."}
      </p>
      {done && source && (
        <div className="mb-6 px-3 py-1 rounded-full text-xs font-bold"
          style={{ background: source === "backend" ? "rgba(78,242,194,0.1)" : "rgba(245,158,11,0.1)", color: source === "backend" ? "#4EF2C2" : "#f59e0b", border: `1px solid ${source === "backend" ? "rgba(78,242,194,0.2)" : "rgba(245,158,11,0.2)"}` }}>
          {source === "backend" ? "✓ Saved to cloud" : "⚡ Local mode"}
        </div>
      )}

      <div className="w-full space-y-2.5 max-w-xs mt-2">
        {STEPS.map((s, i) => (
          <AnimatePresence key={s.label}>
            <motion.div
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: i <= step ? 1 : 0.25, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0"
                style={{
                  background: i < step ? "linear-gradient(135deg, #4EF2C2, #2dd4aa)" : i === step ? "rgba(78,242,194,0.15)" : "rgba(255,255,255,0.04)",
                  border: i === step ? "1px solid #4EF2C2" : "none",
                }}>
                {i < step && <span style={{ color: "#071424", fontSize: 7 }}>✓</span>}
                {i === step && !done && <div className="w-1.5 h-1.5 rounded-full bg-teal-400 pulse-dot" />}
              </div>
              <span style={{ fontSize: "0.78rem", color: i <= step ? "#cbd5e1" : "#334155" }}>{s.label}</span>
            </motion.div>
          </AnimatePresence>
        ))}
      </div>
    </div>
  );
}
