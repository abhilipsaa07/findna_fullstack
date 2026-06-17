"""SQLAlchemy ORM models — these map to your Postgres tables."""
import uuid
from datetime import datetime
from sqlalchemy import String, Float, Integer, DateTime, JSON, ForeignKey, func
from sqlalchemy.orm import Mapped, mapped_column, relationship
from sqlalchemy.dialects.postgresql import UUID
from app.database import Base


class User(Base):
    __tablename__ = "users"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    email: Mapped[str | None] = mapped_column(String(255), unique=True, nullable=True, index=True)
    name: Mapped[str | None] = mapped_column(String(255), nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
    updated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now(), onupdate=func.now())

    analyses: Mapped[list["Analysis"]] = relationship("Analysis", back_populates="user", cascade="all, delete-orphan")


class Analysis(Base):
    __tablename__ = "analyses"

    id: Mapped[uuid.UUID] = mapped_column(UUID(as_uuid=True), primary_key=True, default=uuid.uuid4)
    user_id: Mapped[uuid.UUID | None] = mapped_column(UUID(as_uuid=True), ForeignKey("users.id", ondelete="SET NULL"), nullable=True)

    # Raw input (stored as JSON)
    profile_data: Mapped[dict] = mapped_column(JSON, nullable=False)

    # Scores
    overall_score: Mapped[int] = mapped_column(Integer, nullable=False)
    savings_discipline: Mapped[int] = mapped_column(Integer, default=0)
    risk_stability: Mapped[int] = mapped_column(Integer, default=0)
    expense_control: Mapped[int] = mapped_column(Integer, default=0)
    stress_index: Mapped[int] = mapped_column(Integer, default=0)
    investment_behavior: Mapped[int] = mapped_column(Integer, default=0)
    spending_impulse: Mapped[int] = mapped_column(Integer, default=0)
    category: Mapped[str] = mapped_column(String(50), default="")
    percentile: Mapped[int] = mapped_column(Integer, default=50)

    # Generated outputs
    insights: Mapped[list] = mapped_column(JSON, default=list)
    recommendations: Mapped[list] = mapped_column(JSON, default=list)
    projections: Mapped[list] = mapped_column(JSON, default=list)
    report_summary: Mapped[str] = mapped_column(String(1000), default="")

    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())

    user: Mapped["User | None"] = relationship("User", back_populates="analyses")
