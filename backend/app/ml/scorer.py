"""
Financial DNA Scoring Engine
Ensemble model: weighted rule-based + behavioral feature scoring
"""
import numpy as np
from typing import Dict, Any


def score_clamp(val: float) -> int:
    return int(max(0, min(100, round(val))))


def calculate_dna_score(profile: Dict[str, Any]) -> Dict[str, int]:
    foundation = profile["foundation"]
    behavioral = profile["behavioral"]
    risk = profile["risk"]
    crisis = profile["crisis"]
    spending = profile["spending"]

    # ── Savings Discipline ──────────────────────────────────────────────────────
    savings_rate = foundation["savings_rate"]
    ef_months = foundation["emergency_fund_months"]
    ef_score = min(ef_months / 6.0, 1.0) * 100
    invest_score = (behavioral["consistent_investing"] / 5) * 100

    savings_discipline = score_clamp(
        savings_rate * 0.40 + ef_score * 0.30 + invest_score * 0.30
    )

    # ── Risk Stability ──────────────────────────────────────────────────────────
    crisis_map = {"panic_sell": 20, "partial_sell": 50, "hold_steady": 75, "buy_dip": 95}
    recovery_map = {"weeks": 60, "days": 80, "hours": 95}
    panic_score = 100 - (behavioral["panic_selling"] / 5) * 80
    crisis_score = crisis_map.get(crisis.get("market_crash", ""), 50)
    recovery_score = recovery_map.get(crisis.get("recovery_speed", ""), 70)

    risk_stability = score_clamp(
        panic_score * 0.40 + crisis_score * 0.35 + recovery_score * 0.25
    )

    # ── Expense Control ─────────────────────────────────────────────────────────
    income = max(foundation["monthly_income"], 1)
    expense_ratio = foundation["monthly_expenses"] / income
    expense_score = max(0, (1 - expense_ratio) * 120)
    tracking_score = (behavioral["expense_tracking"] / 5) * 100
    budget_score = (behavioral["budget_adherence"] / 5) * 100

    expense_control = score_clamp(
        min(expense_score, 100) * 0.40 + tracking_score * 0.30 + budget_score * 0.30
    )

    # ── Stress Index ─────────────────────────────────────────────────────────────
    annual_income = income * 12
    debt_ratio = foundation["total_debt"] / max(annual_income, 1)
    debt_stress = max(0, 100 - debt_ratio * 50)
    emi_ratio = foundation["monthly_emi"] / income
    emi_stress = max(0, 100 - emi_ratio * 200)

    stress_index = score_clamp(debt_stress * 0.50 + emi_stress * 0.50)

    # ── Investment Behavior ─────────────────────────────────────────────────────
    freq_map = {"rarely": 20, "occasionally": 55, "regular_sip": 90}
    horizon_map = {"short": 30, "medium": 60, "long": 90}
    exp_map = {"none": 20, "beginner": 45, "intermediate": 70, "advanced": 90}

    investment_behavior = score_clamp(
        freq_map.get(risk.get("investment_frequency", ""), 50) * 0.40 +
        horizon_map.get(risk.get("investment_horizon", ""), 60) * 0.30 +
        exp_map.get(risk.get("past_investment_experience", ""), 50) * 0.30
    )

    # ── Spending Impulse Control ─────────────────────────────────────────────────
    impulse_score = 100 - (behavioral["impulse_buying"] / 5) * 80
    comparison_score = (behavioral["comparison_shopping"] / 5) * 100
    delay_score = (behavioral["delayed_gratification"] / 5) * 100

    spending_impulse = score_clamp(
        impulse_score * 0.40 + comparison_score * 0.30 + delay_score * 0.30
    )

    # ── Overall DNA Score ────────────────────────────────────────────────────────
    overall = score_clamp(
        savings_discipline * 0.25 +
        risk_stability * 0.20 +
        expense_control * 0.20 +
        stress_index * 0.15 +
        investment_behavior * 0.12 +
        spending_impulse * 0.08
    )

    category_map = [(80, "Exemplary"), (65, "Strong"), (50, "Developing"), (35, "At Risk")]
    category = next((c for threshold, c in category_map if overall >= threshold), "Critical")

    percentile = score_clamp(overall * 0.85 + np.random.randint(0, 10))

    return {
        "overall": overall,
        "savings_discipline": savings_discipline,
        "risk_stability": risk_stability,
        "expense_control": expense_control,
        "stress_index": stress_index,
        "investment_behavior": investment_behavior,
        "spending_impulse": spending_impulse,
        "category": category,
        "percentile": percentile,
    }


def generate_insights(profile: Dict[str, Any], score: Dict[str, int]) -> list:
    insights = []
    f = profile["foundation"]
    b = profile["behavioral"]
    c = profile["crisis"]

    if score["savings_discipline"] < 50:
        insights.append({
            "id": "savings_low",
            "title": "Savings discipline below average",
            "description": (
                f"Your savings rate of {f['savings_rate']}% is below the recommended 20–30%. "
                "Building consistent saving habits is the foundation of financial health."
            ),
            "confidence": 90,
            "weight": 30,
            "type": "warning",
            "icon": "⚠️",
        })
    else:
        insights.append({
            "id": "savings_good",
            "title": "Strong savings discipline detected",
            "description": (
                f"Your {f['savings_rate']}% savings rate places you in the top quartile of savers. "
                "Continue this momentum to accelerate wealth building."
            ),
            "confidence": 92,
            "weight": 30,
            "type": "positive",
            "icon": "✅",
        })

    if c.get("market_crash") == "panic_sell":
        insights.append({
            "id": "panic_selling",
            "title": "Panic-selling is your highest behavioral risk",
            "description": (
                "Emotional responses during market downturns consistently destroy wealth. "
                "This pattern costs investors an average of 2–4% annually in missed returns."
            ),
            "confidence": 86,
            "weight": 20,
            "type": "critical",
            "icon": "🚨",
        })

    if b["consistent_investing"] < 3:
        insights.append({
            "id": "investing_inconsistent",
            "title": "Inconsistent investing habit detected",
            "description": (
                "Irregular investment contributions miss the power of rupee-cost averaging. "
                "Systematic Investment Plans (SIPs) reduce timing risk significantly."
            ),
            "confidence": 93,
            "weight": 20,
            "type": "warning",
            "icon": "📉",
        })

    if f["emergency_fund_months"] < 3:
        insights.append({
            "id": "emergency_fund",
            "title": "Emergency fund critically low",
            "description": (
                f"With only {f['emergency_fund_months']} months of reserves, you're highly vulnerable "
                "to financial shocks. Build to 6 months before increasing portfolio risk."
            ),
            "confidence": 88,
            "weight": 15,
            "type": "critical",
            "icon": "🛡️",
        })

    if b["impulse_buying"] > 3:
        insights.append({
            "id": "impulse_buying",
            "title": "Impulse spending pattern identified",
            "description": (
                "Unplanned purchases are eroding your savings potential. Implementing a 24-hour rule "
                "for non-essential purchases can improve savings by 8–15%."
            ),
            "confidence": 84,
            "weight": 18,
            "type": "warning",
            "icon": "🛍️",
        })

    if score["risk_stability"] > 70:
        insights.append({
            "id": "risk_resilient",
            "title": "High financial resilience score",
            "description": (
                "Your ability to remain calm during financial volatility is a rare and valuable trait. "
                "This behavioral edge compounds significantly over time."
            ),
            "confidence": 91,
            "weight": 15,
            "type": "positive",
            "icon": "💪",
        })

    return insights[:5]


def generate_recommendations(profile: Dict[str, Any], score: Dict[str, int]) -> list:
    f = profile["foundation"]
    b = profile["behavioral"]
    recs = []

    if f["savings_rate"] < 20:
        recs.append({
            "id": "automate_savings",
            "title": "Automate 20% salary to savings",
            "description": "Set up automatic transfer on salary day. Remove temptation before you can spend it.",
            "timeframe": "immediate",
            "impact": "high",
            "category": "Savings",
        })

    sip_amount = round(f["monthly_income"] * 0.10 / 500) * 500
    recs.append({
        "id": "start_sip",
        "title": f"Start ₹{sip_amount:,.0f} SIP immediately",
        "description": "Begin a diversified equity mutual fund SIP. Starting today vs. 1 year from now can make a ₹3–5L difference over 10 years.",
        "timeframe": "immediate",
        "impact": "high",
        "category": "Investing",
    })

    if f["emergency_fund_months"] < 6:
        needed = (6 - f["emergency_fund_months"]) * f["monthly_expenses"]
        recs.append({
            "id": "emergency_fund",
            "title": "Build 6-month emergency fund",
            "description": f"You need ₹{needed:,.0f} more in liquid savings. Target a high-yield liquid fund.",
            "timeframe": "30_days",
            "impact": "high",
            "category": "Security",
        })

    if b["impulse_buying"] > 3:
        recs.append({
            "id": "reduce_discretionary",
            "title": "Reduce discretionary spending by 12%",
            "description": "Implement the 72-hour rule for purchases over ₹2,000. Track impulse vs. planned purchases for 30 days.",
            "timeframe": "30_days",
            "impact": "medium",
            "category": "Spending",
        })

    recs.extend([
        {
            "id": "debt_reduction",
            "title": "Aggressive debt payoff using avalanche method",
            "description": "List all debts by interest rate. Direct extra income to highest-rate debt first.",
            "timeframe": "90_days",
            "impact": "high",
            "category": "Debt",
        },
        {
            "id": "portfolio_review",
            "title": "Quarterly portfolio rebalancing schedule",
            "description": "Set reminders to review and rebalance quarterly. Target 60% equity, 30% debt, 10% alternatives.",
            "timeframe": "90_days",
            "impact": "medium",
            "category": "Investing",
        },
        {
            "id": "term_insurance",
            "title": "Get term insurance coverage",
            "description": f"At your income level, you need ₹{f['monthly_income'] * 120:,.0f} coverage. Term insurance provides this at minimal cost.",
            "timeframe": "1_year",
            "impact": "high",
            "category": "Protection",
        },
        {
            "id": "tax_optimization",
            "title": "Max out Section 80C investments",
            "description": "Utilize full ₹1.5L deduction through ELSS, PPF, or NPS. Saves ₹30,000–46,800 annually in taxes.",
            "timeframe": "1_year",
            "impact": "high",
            "category": "Tax",
        },
    ])

    return recs


def generate_projections(profile: Dict[str, Any]) -> list:
    f = profile["foundation"]
    monthly_savings = (f["monthly_income"] * f["savings_rate"]) / 100
    optimized = f["monthly_income"] * 0.25
    potential = f["monthly_income"] * 0.35
    base = f["total_savings"]

    result = []
    for i in range(1, 25):
        result.append({
            "month": f"M{i}",
            "current": int(base + monthly_savings * i * (1.01 ** i)),
            "optimized": int(base + optimized * i * (1.012 ** i)),
            "potential": int(base + potential * i * (1.015 ** i)),
        })
    return result
