"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { getDNACategory } from "@/lib/utils";

interface Props {
  score: number;
  size?: number;
  strokeWidth?: number;
  showLabel?: boolean;
}

export default function ScoreRing({ score, size = 220, strokeWidth = 12, showLabel = true }: Props) {
  const [animatedScore, setAnimatedScore] = useState(0);
  const category = getDNACategory(score);
  const r = (size - strokeWidth * 2) / 2;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - animatedScore / 100);

  useEffect(() => {
    let start: number | null = null;
    const duration = 1800;
    const animate = (ts: number) => {
      if (!start) start = ts;
      const progress = Math.min((ts - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setAnimatedScore(Math.round(ease * score));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [score]);

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="score-ring">
        {/* Background track */}
        <circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="rgba(78,242,194,0.08)"
          strokeWidth={strokeWidth}
        />
        {/* Tick marks */}
        {Array.from({ length: 20 }).map((_, i) => {
          const angle = (i / 20) * 360 - 90;
          const rad = (angle * Math.PI) / 180;
          const x1 = size / 2 + (r + strokeWidth * 0.7) * Math.cos(rad);
          const y1 = size / 2 + (r + strokeWidth * 0.7) * Math.sin(rad);
          const x2 = size / 2 + (r + strokeWidth * 1.3) * Math.cos(rad);
          const y2 = size / 2 + (r + strokeWidth * 1.3) * Math.sin(rad);
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
              stroke="rgba(78,242,194,0.15)" strokeWidth={1} />
          );
        })}
        {/* Gradient arc */}
        <defs>
          <linearGradient id="scoreGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4EF2C2" />
            <stop offset="100%" stopColor="#00d4ff" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
          </filter>
        </defs>
        <motion.circle
          cx={size / 2} cy={size / 2} r={r}
          fill="none"
          stroke="url(#scoreGrad)"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          filter="url(#glow)"
        />
      </svg>

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="text-6xl font-black leading-none" style={{ color: "#4EF2C2" }}>
          {animatedScore}
        </div>
        <div className="text-slate-400 text-sm mt-1">/ 100</div>
        {showLabel && (
          <div
            className="mt-2 text-xs font-bold px-3 py-1 rounded-full"
            style={{
              background: `${category.color}18`,
              color: category.color,
              border: `1px solid ${category.color}40`,
            }}
          >
            {category.label}
          </div>
        )}
      </div>
    </div>
  );
}
