from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    PROJECT_NAME: str = "Zealthy API"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api/v1"

    # CORS
    ALLOWED_ORIGINS: List[str] = [
        "http://localhost:3000",
        "http://localhost:5173",
    ]

    # Database (add when needed)
    # DATABASE_URL: str = "sqlite:///./zealthy.db"

    class Config:
        env_file = ".env"
        case_sensitive = True


settings = Settings()
