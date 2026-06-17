import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from app.database import get_db
from app.models.schemas import DNAProfileRequest, DNAAnalysisResponse
from app.models.db_models import Analysis
from app.ml.scorer import (
    calculate_dna_score,
    generate_insights,
    generate_recommendations,
    generate_projections,
)
from app.services.analysis_service import (
    save_analysis,
    get_analysis,
    get_recent_analyses,
    get_score_stats,
)

router = APIRouter(prefix="/api/v1", tags=["analysis"])


@router.post("/analyze", response_model=DNAAnalysisResponse)
async def analyze_dna(
    request: DNAProfileRequest,
    db: AsyncSession = Depends(get_db),
):
    profile = request.model_dump()

    score_data  = calculate_dna_score(profile)
    insights    = generate_insights(profile, score_data)
    recs        = generate_recommendations(profile, score_data)
    projections = generate_projections(profile)

    cat     = score_data["category"]
    overall = score_data["overall"]
    summary = (
        f"Your Financial DNA Score is {overall}/100 ({cat}). "
        f"Savings discipline: {score_data['savings_discipline']}. "
        f"Risk stability: {score_data['risk_stability']}. "
        f"You are in the {score_data['percentile']}th percentile."
    )

    from app.models.schemas import (
        DNAScore, BehavioralInsight, Recommendation, WealthProjection
    )

    result = DNAAnalysisResponse(
        score=DNAScore(**score_data),
        insights=[BehavioralInsight(**i) for i in insights],
        recommendations=[Recommendation(**r) for r in recs],
        projections=[WealthProjection(**p) for p in projections],
        report_summary=summary,
    )

    # Persist to DB (fire-and-forget style — don't fail the request if DB is down)
    try:
        saved = await save_analysis(db, request, result)
        # Return the DB-assigned ID so frontend can reference it
        result_dict = result.model_dump()
        result_dict["analysis_id"] = str(saved.id)
        return result_dict
    except Exception:
        # DB unavailable — still return the result
        return result


@router.get("/analysis/{analysis_id}")
async def get_analysis_by_id(
    analysis_id: uuid.UUID,
    db: AsyncSession = Depends(get_db),
):
    analysis = await get_analysis(db, analysis_id)
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return {
        "id": str(analysis.id),
        "overall_score": analysis.overall_score,
        "category": analysis.category,
        "insights": analysis.insights,
        "recommendations": analysis.recommendations,
        "created_at": analysis.created_at.isoformat(),
    }


@router.get("/stats")
async def get_platform_stats(db: AsyncSession = Depends(get_db)):
    return await get_score_stats(db)


@router.get("/health")
async def health():
    return {"status": "ok", "service": "FinDNA API", "version": "2.4.0"}
