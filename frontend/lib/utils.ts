import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency = "₹"): string {
  if (amount >= 10000000) return `${currency}${(amount / 10000000).toFixed(1)}Cr`;
  if (amount >= 100000) return `${currency}${(amount / 100000).toFixed(1)}L`;
  if (amount >= 1000) return `${currency}${(amount / 1000).toFixed(1)}K`;
  return `${currency}${amount.toLocaleString()}`;
}

export function getDNACategory(score: number): { label: string; color: string; description: string } {
  if (score >= 80) return { label: "Exemplary", color: "#4EF2C2", description: "Elite financial behavior" };
  if (score >= 65) return { label: "Strong", color: "#00d4ff", description: "Above average financial health" };
  if (score >= 50) return { label: "Developing", color: "#f59e0b", description: "Room for improvement" };
  if (score >= 35) return { label: "At Risk", color: "#f97316", description: "Needs attention" };
  return { label: "Critical", color: "#ef4444", description: "Immediate action required" };
}

export function lerp(start: number, end: number, t: number): number {
  return start + (end - start) * t;
}
