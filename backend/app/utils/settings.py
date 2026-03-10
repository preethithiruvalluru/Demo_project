from functools import lru_cache
from pydantic import AnyHttpUrl
from pydantic_settings import BaseSettings
from typing import List
from pathlib import Path


class Settings(BaseSettings):
    app_name: str = "LearnPulse AI – Concept Drift Detection System"
    backend_cors_origins: List[AnyHttpUrl] = []

    # SQLite (default for local/dev)
    sqlite_path: str = "backend/database/learnpulse.sqlite3"

    jwt_secret_key: str = "CHANGE_ME_DEV_SECRET"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 60 * 24

    class Config:
        env_file = ".env"

    @property
    def sqlalchemy_database_uri(self) -> str:
        p = Path(self.sqlite_path)
        if not p.is_absolute():
            p = Path.cwd() / p
        p.parent.mkdir(parents=True, exist_ok=True)
        return f"sqlite:///{p.as_posix()}"

    @property
    def cors_origins(self) -> List[str]:
        if self.backend_cors_origins:
            return [str(origin) for origin in self.backend_cors_origins]
        return ["http://localhost:3000", "http://127.0.0.1:3000"]


@lru_cache()
def get_settings() -> Settings:
    return Settings()

