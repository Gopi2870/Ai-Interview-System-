import os
from pydantic_settings import BaseSettings
from typing import Optional

class Settings(BaseSettings):
    SECRET_KEY: str = os.getenv("SECRET_KEY", "prod_super_secret_signing_key_987654321")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 1440  # 24 hours

    # Database URLs
    # SQLite is the zero-setup default. If DB_HOST/DB_USER are configured in .env, it can connect to MySQL
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./interview_coach.db")
    
    # AI Keys
    GEMINI_API_KEY: Optional[str] = os.getenv("GEMINI_API_KEY", "")
    OPENAI_API_KEY: Optional[str] = os.getenv("OPENAI_API_KEY", "")
    AI_PROVIDER: str = os.getenv("AI_PROVIDER", "gemini") # 'gemini' or 'openai' or 'mock'

    # CORS Allowed Origins
    ALLOWED_ORIGINS: str = "*"

    # Upload configurations
    UPLOAD_DIR: str = "uploads"

    class Config:
        env_file = ".env"
        extra = "ignore"

settings = Settings()

# Ensure uploads directory exists
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
