from pydantic import BaseModel, Field
from typing import Optional, List


class FinancialFoundation(BaseModel):
    monthly_income: float = Field(ge=0)
    monthly_expenses: float = Field(ge=0)
    total_savings: float = Field(ge=0)
    total_debt: float = Field(ge=0)
    monthly_emi: float = Field(ge=0)
    emergency_fund_months: float = Field(ge=0)
    savings_rate: float = Field(ge=0, le=100)


class BehavioralData(BaseModel):
    impulse_buying: int = Field(ge=1, le=5)
    panic_selling: int = Field(ge=1, le=5)
    expense_tracking: int = Field(ge=1, le=5)
    consistent_investing: int = Field(ge=1, le=5)
    comparison_shopping: int = Field(ge=1, le=5)
    budget_adherence: int = Field(ge=1, le=5)
    financial_planning: int = Field(ge=1, le=5)
    debt_comfort: int = Field(ge=1, le=5)
    lifestyle_inflation: int = Field(ge=1, le=5)
    delayed_gratification: int = Field(ge=1, le=5)


class RiskProfile(BaseModel):
    investment_horizon: str
    age_group: Optional[str] = ""
    dependents: int = Field(ge=0)
    emergency_reserve: Optional[str] = ""
    income_stability: Optional[str] = ""
    job_type: Optional[str] = ""
    past_investment_experience: str
    risk_tolerance: str
    investment_frequency: str


class CrisisResponse(BaseModel):
    market_crash: str
    job_loss: Optional[str] = ""
    medical_emergency: Optional[str] = ""
    inflation_spike: Optional[str] = ""
    recovery_speed: str


class SpendingHabits(BaseModel):
    dining_out_frequency: str
    subscription_count: int = Field(ge=0)
    luxury_spending: float = Field(ge=0, le=100)
    needs_vs_wants_ratio: int = Field(ge=1, le=10)
    financial_goals_count: int = Field(ge=0)


class DNAProfileRequest(BaseModel):
    foundation: FinancialFoundation
    behavioral: BehavioralData
    risk: RiskProfile
    crisis: CrisisResponse
    spending: SpendingHabits


class DNAScore(BaseModel):
    overall: int
    savings_discipline: int
    risk_stability: int
    expense_control: int
    stress_index: int
    investment_behavior: int
    spending_impulse: int
    category: str
    percentile: int


class BehavioralInsight(BaseModel):
    id: str
    title: str
    description: str
    confidence: int
    weight: int
    type: str
    icon: str


class Recommendation(BaseModel):
    id: str
    title: str
    description: str
    timeframe: str
    impact: str
    category: str


class WealthProjection(BaseModel):
    month: str
    current: int
    optimized: int
    potential: int


class DNAAnalysisResponse(BaseModel):
    score: DNAScore
    insights: List[BehavioralInsight]
    recommendations: List[Recommendation]
    projections: List[WealthProjection]
    report_summary: str
