import os
import json
import uuid
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.core.config import settings
from app.models.schemas import User, Resume, ResumeResponseSchema
from app.services.resume_service import ResumeService

router = APIRouter(prefix="/api/resume", tags=["resume"])

@router.post("/upload", response_model=ResumeResponseSchema)
async def upload_resume(
    file: UploadFile = File(...), 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Validate extension
    filename = file.filename
    ext = os.path.splitext(filename)[1].lower()
    if ext not in [".pdf", ".docx", ".doc"]:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Unsupported file format. Please upload a PDF or Word document."
        )

    # Make secure path
    unique_filename = f"{uuid.uuid4()}{ext}"
    filepath = os.path.join(settings.UPLOAD_DIR, unique_filename)

    # Save physical file
    try:
        with open(filepath, "wb") as buffer:
            content = await file.read()
            buffer.write(content)
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to save file: {str(e)}"
        )

    # Extract text and parse with AI / Mock Simulation
    try:
        parsed_data = ResumeService.parse_resume(filepath, filename)
    except Exception as e:
        # Clean up file on failure
        if os.path.exists(filepath):
            os.remove(filepath)
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed parsing resume: {str(e)}"
        )

    # Extract scores and arrays
    ats_score = parsed_data.get("ats_score", 0)
    resume_score = parsed_data.get("resume_score", 0)
    suggestions = parsed_data.get("suggestions", [])
    missing_skills = parsed_data.get("missing_skills", [])

    # Remove fields from core parsed_data to store it cleanly in database
    db_parsed_data = {
        "name": parsed_data.get("name", "Unknown Candidate"),
        "email": parsed_data.get("email", current_user.email),
        "phone": parsed_data.get("phone", ""),
        "education": parsed_data.get("education", []),
        "skills": parsed_data.get("skills", []),
        "experience": parsed_data.get("experience", []),
        "projects": parsed_data.get("projects", [])
    }

    # Save to db
    db_resume = Resume(
        user_id=current_user.id,
        filename=filename,
        filepath=filepath,
        parsed_data=json.dumps(db_parsed_data),
        ats_score=ats_score,
        resume_score=resume_score,
        suggestions=json.dumps(suggestions),
        missing_skills=json.dumps(missing_skills)
    )
    db.add(db_resume)
    db.commit()
    db.refresh(db_resume)

    # Format to schema output
    return {
        "id": db_resume.id,
        "filename": db_resume.filename,
        "ats_score": db_resume.ats_score,
        "resume_score": db_resume.resume_score,
        "parsed_data": db_parsed_data,
        "suggestions": suggestions,
        "missing_skills": missing_skills,
        "created_at": db_resume.created_at
    }

@router.get("/profile", response_model=ResumeResponseSchema)
def get_resume_profile(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Fetch user's latest resume
    db_resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).first()
    if not db_resume:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="No resume profile found. Please upload a resume first."
        )

    return {
        "id": db_resume.id,
        "filename": db_resume.filename,
        "ats_score": db_resume.ats_score,
        "resume_score": db_resume.resume_score,
        "parsed_data": json.loads(db_resume.parsed_data or "{}"),
        "suggestions": json.loads(db_resume.suggestions or "[]"),
        "missing_skills": json.loads(db_resume.missing_skills or "[]"),
        "created_at": db_resume.created_at
    }
