/**
 * FinDNA API client
 * Uses NEXT_PUBLIC_API_URL env var, falls back to local DNA engine if backend unreachable.
 */
import type { DNAProfile, DNAScore, BehavioralInsight, Recommendation, WealthProjection } from "@/app/types";
import { calculateDNAScore, generateInsights, generateRecommendations, generateWealthProjections } from "./dna-engine";

const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

export interface AnalysisResult {
  score: DNAScore;
  insights: BehavioralInsight[];
  recommendations: Recommendation[];
  projections: WealthProjection[];
  report_summary: string;
  analysis_id?: string;
  source: "backend" | "local";
}

export async function analyzeProfile(profile: DNAProfile): Promise<AnalysisResult> {
  // Try backend first
  if (API_BASE) {
    try {
      const res = await fetch(`${API_BASE}/api/v1/analyze`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
        signal: AbortSignal.timeout(8000), // 8s timeout
      });

      if (res.ok) {
        const data = await res.json();
        return { ...data, source: "backend" };
      }
    } catch (err) {
      console.warn("Backend unreachable, using local engine:", err);
    }
  }

  // Fallback: run entirely client-side
  const score = calculateDNAScore(profile);
  const insights = generateInsights(profile, score);
  const recommendations = generateRecommendations(profile, score);
  const projections = generateWealthProjections(profile, score);

  return {
    score,
    insights,
    recommendations,
    projections,
    report_summary: `Financial DNA Score: ${score.overall}/100 (${score.category}). ${score.percentile}th percentile.`,
    source: "local",
  };
}

export async function getPlatformStats() {
  if (!API_BASE) return null;
  try {
    const res = await fetch(`${API_BASE}/api/v1/stats`, { signal: AbortSignal.timeout(4000) });
    if (res.ok) return res.json();
  } catch {}
  return null;
}

export async function healthCheck(): Promise<boolean> {
  if (!API_BASE) return false;
  try {
    const res = await fetch(`${API_BASE}/api/v1/health`, { signal: AbortSignal.timeout(3000) });
    return res.ok;
  } catch {
    return false;
  }
}
