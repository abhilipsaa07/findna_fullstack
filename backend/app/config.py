from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql+asyncpg://findna_user:findna_pass@localhost:5432/findna_db"
    DATABASE_URL_SYNC: str = "postgresql://findna_user:findna_pass@localhost:5432/findna_db"
    SECRET_KEY: str = "dev-secret-key"
    ENVIRONMENT: str = "development"
    OPENAI_API_KEY: str = ""
    ALLOWED_ORIGINS: str = "http://localhost:3000"

    @property
    def origins_list(self) -> List[str]:
        return [o.strip() for o in self.ALLOWED_ORIGINS.split(",")]

    class Config:
        env_file = ".env"
        extra = "ignore"


settings = Settings()
