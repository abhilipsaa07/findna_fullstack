"""Business logic — save/retrieve analyses from DB."""
import uuid
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc
from app.models.db_models import Analysis, User
from app.models.schemas import DNAProfileRequest, DNAAnalysisResponse


async def save_analysis(
    db: AsyncSession,
    profile: DNAProfileRequest,
    result: DNAAnalysisResponse,
    user_id: uuid.UUID | None = None,
) -> Analysis:
    analysis = Analysis(
        user_id=user_id,
        profile_data=profile.model_dump(),
        overall_score=result.score.overall,
        savings_discipline=result.score.savings_discipline,
        risk_stability=result.score.risk_stability,
        expense_control=result.score.expense_control,
        stress_index=result.score.stress_index,
        investment_behavior=result.score.investment_behavior,
        spending_impulse=result.score.spending_impulse,
        category=result.score.category,
        percentile=result.score.percentile,
        insights=[i.model_dump() for i in result.insights],
        recommendations=[r.model_dump() for r in result.recommendations],
        projections=[p.model_dump() for p in result.projections],
        report_summary=result.report_summary,
    )
    db.add(analysis)
    await db.flush()
    await db.refresh(analysis)
    return analysis


async def get_analysis(db: AsyncSession, analysis_id: uuid.UUID) -> Analysis | None:
    result = await db.execute(select(Analysis).where(Analysis.id == analysis_id))
    return result.scalar_one_or_none()


async def get_recent_analyses(db: AsyncSession, limit: int = 10) -> list[Analysis]:
    result = await db.execute(
        select(Analysis).order_by(desc(Analysis.created_at)).limit(limit)
    )
    return list(result.scalars().all())


async def get_score_stats(db: AsyncSession) -> dict:
    from sqlalchemy import func
    result = await db.execute(
        select(
            func.count(Analysis.id).label("total"),
            func.avg(Analysis.overall_score).label("avg_score"),
            func.min(Analysis.overall_score).label("min_score"),
            func.max(Analysis.overall_score).label("max_score"),
        )
    )
    row = result.one()
    return {
        "total_analyses": row.total or 0,
        "avg_score": round(float(row.avg_score or 0), 1),
        "min_score": row.min_score or 0,
        "max_score": row.max_score or 0,
    }
