from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.config import settings
from app.database import engine, Base
from app.api.routes.analyze import router as analyze_router

# Import models so Base knows about them before create_all
import app.models.db_models  # noqa: F401


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Create all tables if they don't exist (idempotent)
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
    yield
    await engine.dispose()


app = FastAPI(
    title="FinDNA API",
    description="AI Financial DNA Engine — Behavioral Finance Intelligence Platform",
    version="2.4.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analyze_router)


@app.get("/")
async def root():
    return {
        "name": "FinDNA API",
        "version": "2.4.0",
        "status": "operational",
        "docs": "/docs",
        "environment": settings.ENVIRONMENT,
    }
