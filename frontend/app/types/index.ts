export interface FinancialFoundation {
  monthly_income: number;
  monthly_expenses: number;
  total_savings: number;
  total_debt: number;
  monthly_emi: number;
  emergency_fund_months: number;
  savings_rate: number;
}

export interface BehavioralData {
  impulse_buying: number;
  panic_selling: number;
  expense_tracking: number;
  consistent_investing: number;
  comparison_shopping: number;
  budget_adherence: number;
  financial_planning: number;
  debt_comfort: number;
  lifestyle_inflation: number;
  delayed_gratification: number;
}

export interface RiskProfile {
  investment_horizon: string;
  age_group: string;
  dependents: number;
  emergency_reserve: string;
  income_stability: string;
  job_type: string;
  past_investment_experience: string;
  risk_tolerance: string;
  investment_frequency: string;
}

export interface CrisisResponse {
  market_crash: string;
  job_loss: string;
  medical_emergency: string;
  inflation_spike: string;
  recovery_speed: string;
}

export interface SpendingHabits {
  dining_out_frequency: string;
  subscription_count: number;
  luxury_spending: number;
  needs_vs_wants_ratio: number;
  financial_goals_count: number;
}

export interface DNAProfile {
  foundation: FinancialFoundation;
  behavioral: BehavioralData;
  risk: RiskProfile;
  crisis: CrisisResponse;
  spending: SpendingHabits;
}

export interface DNAScore {
  overall: number;
  savings_discipline: number;
  risk_stability: number;
  expense_control: number;
  stress_index: number;
  investment_behavior: number;
  spending_impulse: number;
  category: string;
  percentile: number;
}

export interface BehavioralInsight {
  id: string;
  title: string;
  description: string;
  confidence: number;
  weight: number;
  type: "positive" | "warning" | "critical" | "info";
  icon: string;
}

export interface Recommendation {
  id: string;
  title: string;
  description: string;
  timeframe: "immediate" | "30_days" | "90_days" | "1_year";
  impact: "high" | "medium" | "low";
  category: string;
}

export interface WealthProjection {
  month: string;
  current: number;
  optimized: number;
  potential: number;
}
