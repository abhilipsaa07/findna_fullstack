import type { DNAProfile, DNAScore, BehavioralInsight, Recommendation, WealthProjection } from "@/app/types";

export function calculateDNAScore(profile: DNAProfile): DNAScore {
  const { foundation, behavioral, risk, crisis, spending } = profile;

  // Savings Discipline (0-100)
  const savingsRate = foundation.savings_rate;
  const emergencyScore = Math.min(foundation.emergency_fund_months / 6, 1) * 100;
  const consistencyScore = (behavioral.consistent_investing / 5) * 100;
  const savingsDiscipline = Math.round(
    savingsRate * 0.4 + emergencyScore * 0.3 + consistencyScore * 0.3
  );

  // Risk Stability (0-100)
  const crisisMap: Record<string, number> = {
    panic_sell: 20, partial_sell: 50, hold_steady: 75, buy_dip: 95
  };
  const recoveryMap: Record<string, number> = { weeks: 60, days: 80, hours: 95 };
  const panicScore = 100 - (behavioral.panic_selling / 5) * 80;
  const crisisScore = crisisMap[crisis.market_crash] ?? 50;
  const recoveryScore = recoveryMap[crisis.recovery_speed] ?? 70;
  const riskStability = Math.round(panicScore * 0.4 + crisisScore * 0.35 + recoveryScore * 0.25);

  // Expense Control (0-100)
  const expenseRatio = foundation.monthly_expenses / foundation.monthly_income;
  const expenseScore = Math.max(0, (1 - expenseRatio) * 120);
  const trackingScore = (behavioral.expense_tracking / 5) * 100;
  const budgetScore = (behavioral.budget_adherence / 5) * 100;
  const expenseControl = Math.round(
    Math.min(expenseScore, 100) * 0.4 + trackingScore * 0.3 + budgetScore * 0.3
  );

  // Stress Index (lower stress = higher score)
  const debtRatio = foundation.total_debt / Math.max(foundation.monthly_income * 12, 1);
  const debtStress = Math.max(0, 100 - debtRatio * 50);
  const emiStress = Math.max(0, 100 - (foundation.monthly_emi / foundation.monthly_income) * 200);
  const stressIndex = Math.round(debtStress * 0.5 + emiStress * 0.5);

  // Investment Behavior
  const freqMap: Record<string, number> = { rarely: 20, occasionally: 55, regular_sip: 90 };
  const horizonMap: Record<string, number> = { short: 30, medium: 60, long: 90 };
  const expMap: Record<string, number> = { none: 20, beginner: 45, intermediate: 70, advanced: 90 };
  const investmentBehavior = Math.round(
    (freqMap[risk.investment_frequency] ?? 50) * 0.4 +
    (horizonMap[risk.investment_horizon] ?? 60) * 0.3 +
    (expMap[risk.past_investment_experience] ?? 50) * 0.3
  );

  // Spending Impulse (higher = less impulsive = better)
  const impulseScore = 100 - (behavioral.impulse_buying / 5) * 80;
  const comparisonScore = (behavioral.comparison_shopping / 5) * 100;
  const delayScore = (behavioral.delayed_gratification / 5) * 100;
  const spendingImpulse = Math.round(
    impulseScore * 0.4 + comparisonScore * 0.3 + delayScore * 0.3
  );

  const overall = Math.round(
    savingsDiscipline * 0.25 +
    riskStability * 0.20 +
    expenseControl * 0.20 +
    stressIndex * 0.15 +
    investmentBehavior * 0.12 +
    spendingImpulse * 0.08
  );

  const getCategory = (s: number) => {
    if (s >= 80) return "Exemplary";
    if (s >= 65) return "Strong";
    if (s >= 50) return "Developing";
    if (s >= 35) return "At Risk";
    return "Critical";
  };

  return {
    overall: Math.min(100, Math.max(0, overall)),
    savings_discipline: Math.min(100, Math.max(0, savingsDiscipline)),
    risk_stability: Math.min(100, Math.max(0, riskStability)),
    expense_control: Math.min(100, Math.max(0, expenseControl)),
    stress_index: Math.min(100, Math.max(0, stressIndex)),
    investment_behavior: Math.min(100, Math.max(0, investmentBehavior)),
    spending_impulse: Math.min(100, Math.max(0, spendingImpulse)),
    category: getCategory(overall),
    percentile: Math.round(overall * 0.85 + Math.random() * 10),
  };
}

export function generateInsights(profile: DNAProfile, score: DNAScore): BehavioralInsight[] {
  const insights: BehavioralInsight[] = [];

  if (score.savings_discipline < 50) {
    insights.push({
      id: "savings_low",
      title: "Savings discipline below average",
      description: `Your savings rate of ${profile.foundation.savings_rate}% is below the recommended 20-30%. Building consistent saving habits is the foundation of financial health.`,
      confidence: 90,
      weight: 30,
      type: "warning",
      icon: "⚠️",
    });
  } else {
    insights.push({
      id: "savings_good",
      title: "Strong savings discipline detected",
      description: `Your ${profile.foundation.savings_rate}% savings rate places you in the top quartile of savers. Continue this momentum to accelerate wealth building.`,
      confidence: 92,
      weight: 30,
      type: "positive",
      icon: "✅",
    });
  }

  if (profile.crisis.market_crash === "panic_sell") {
    insights.push({
      id: "panic_selling",
      title: "Panic-selling is your highest behavioral risk",
      description: "Emotional responses during market downturns consistently destroy wealth. This pattern costs investors an average of 2-4% annually in missed returns.",
      confidence: 86,
      weight: 20,
      type: "critical",
      icon: "🚨",
    });
  }

  if (profile.behavioral.consistent_investing < 3) {
    insights.push({
      id: "investing_inconsistent",
      title: "Inconsistent investing habit detected",
      description: "Irregular investment contributions miss the power of rupee-cost averaging. Systematic Investment Plans (SIPs) reduce timing risk significantly.",
      confidence: 93,
      weight: 20,
      type: "warning",
      icon: "📉",
    });
  }

  if (profile.foundation.emergency_fund_months < 3) {
    insights.push({
      id: "emergency_fund",
      title: "Emergency fund critically low",
      description: `With only ${profile.foundation.emergency_fund_months} months of reserves, you're highly vulnerable to financial shocks. Build to 6 months before increasing portfolio risk.`,
      confidence: 88,
      weight: 15,
      type: "critical",
      icon: "🛡️",
    });
  }

  if (profile.behavioral.impulse_buying > 3) {
    insights.push({
      id: "impulse_buying",
      title: "Impulse spending pattern identified",
      description: "Unplanned purchases are eroding your savings potential. Implementing a 24-hour rule for non-essential purchases can improve savings by 8-15%.",
      confidence: 84,
      weight: 18,
      type: "warning",
      icon: "🛍️",
    });
  }

  if (score.risk_stability > 70) {
    insights.push({
      id: "risk_resilient",
      title: "High financial resilience score",
      description: "Your ability to remain calm during financial volatility is a rare and valuable trait. This behavioral edge compounds significantly over time.",
      confidence: 91,
      weight: 15,
      type: "positive",
      icon: "💪",
    });
  }

  return insights.slice(0, 5);
}

export function generateRecommendations(profile: DNAProfile, score: DNAScore): Recommendation[] {
  const recs: Recommendation[] = [];

  if (profile.foundation.savings_rate < 20) {
    recs.push({
      id: "automate_savings",
      title: "Automate 20% salary to savings",
      description: "Set up an automatic transfer on salary day to a separate savings account. Remove temptation before you can spend it.",
      timeframe: "immediate",
      impact: "high",
      category: "Savings",
    });
  }

  recs.push({
    id: "start_sip",
    title: `Start ₹${Math.round(profile.foundation.monthly_income * 0.1 / 500) * 500} SIP immediately`,
    description: "Begin a diversified equity mutual fund SIP. Starting today vs. 1 year from now can make a ₹3-5L difference over 10 years.",
    timeframe: "immediate",
    impact: "high",
    category: "Investing",
  });

  if (profile.foundation.emergency_fund_months < 6) {
    recs.push({
      id: "emergency_fund",
      title: "Build 6-month emergency fund",
      description: `You need ₹${((6 - profile.foundation.emergency_fund_months) * profile.foundation.monthly_expenses).toLocaleString()} more in liquid savings. Target a high-yield liquid fund.`,
      timeframe: "30_days",
      impact: "high",
      category: "Security",
    });
  }

  if (profile.behavioral.impulse_buying > 3) {
    recs.push({
      id: "reduce_discretionary",
      title: "Reduce discretionary spending by 12%",
      description: "Implement the 72-hour rule for purchases over ₹2,000. Track impulse vs. planned purchases for 30 days.",
      timeframe: "30_days",
      impact: "medium",
      category: "Spending",
    });
  }

  recs.push({
    id: "debt_reduction",
    title: "Aggressive debt payoff using avalanche method",
    description: "List all debts by interest rate. Direct extra income to highest-rate debt first while maintaining minimums on others.",
    timeframe: "90_days",
    impact: "high",
    category: "Debt",
  });

  recs.push({
    id: "portfolio_review",
    title: "Quarterly portfolio rebalancing schedule",
    description: "Set calendar reminders to review and rebalance your portfolio every quarter. Target 60% equity, 30% debt, 10% alternatives.",
    timeframe: "90_days",
    impact: "medium",
    category: "Investing",
  });

  recs.push({
    id: "term_insurance",
    title: "Get term insurance coverage",
    description: `At your income level, you need ₹${(profile.foundation.monthly_income * 120).toLocaleString()} coverage. Term insurance provides this at minimal cost.`,
    timeframe: "1_year",
    impact: "high",
    category: "Protection",
  });

  recs.push({
    id: "tax_optimization",
    title: "Max out Section 80C investments",
    description: "Utilize full ₹1.5L deduction through ELSS, PPF, or NPS. This saves ₹30,000-46,800 annually in taxes.",
    timeframe: "1_year",
    impact: "high",
    category: "Tax",
  });

  return recs;
}

export function generateWealthProjections(profile: DNAProfile, score: DNAScore): WealthProjection[] {
  const { monthly_income, savings_rate, total_savings } = profile.foundation;
  const monthlySavings = (monthly_income * savings_rate) / 100;
  const optimizedSavings = monthly_income * 0.25;
  const potentialSavings = monthly_income * 0.35;

  return Array.from({ length: 24 }, (_, i) => {
    const month = i + 1;
    const current = total_savings + monthlySavings * month * Math.pow(1.01, month);
    const optimized = total_savings + optimizedSavings * month * Math.pow(1.012, month);
    const potential = total_savings + potentialSavings * month * Math.pow(1.015, month);
    return {
      month: `M${month}`,
      current: Math.round(current),
      optimized: Math.round(optimized),
      potential: Math.round(potential),
    };
  });
}
