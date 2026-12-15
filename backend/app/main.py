from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
import os

from app.core.config import settings
from app.core.database import engine, Base
from app.routes import auth, resume, interview, report, admin

# Perform database migration/creation on startup
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="AI Interview Coach Backend",
    description="REST API for Mock Interviews, Resume analysis, and performance analytics.",
    version="1.0.0"
)

# CORS configurations
app.add_middleware(
    CORSMiddleware,
    allow_origins=[settings.ALLOWED_ORIGINS],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Ensure uploads folder is served statically
os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Include APIRouters
app.include_router(auth.router)
app.include_router(resume.router)
app.include_router(interview.router)
app.include_router(report.router)
app.include_router(admin.router)

@app.get("/")
def health_check():
    return {
        "status": "healthy",
        "service": "AI Interview Coach API",
        "database": settings.DATABASE_URL.split("://")[0]
    }
