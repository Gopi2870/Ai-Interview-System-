from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_admin
from app.models.schemas import User, Resume, InterviewSession, KBQuestionAdd
from typing import List, Dict, Any

router = APIRouter(prefix="/api/admin", tags=["admin"])

@router.get("/stats")
def get_admin_stats(
    db: Session = Depends(get_db), 
    admin_user = Depends(get_current_admin)
):
    total_users = db.query(User).count()
    total_resumes = db.query(Resume).count()
    total_sessions = db.query(InterviewSession).count()
    
    # Calculate global average score
    completed_sessions = db.query(InterviewSession).filter(InterviewSession.status == "completed").all()
    avg_score = 0.0
    if completed_sessions:
        avg_score = round(sum(s.overall_score or 0 for s in completed_sessions) / len(completed_sessions), 1)

    # Collect global recent activities
    recent_activities = []
    
    # Recent users
    users = db.query(User).order_by(User.created_at.desc()).limit(3).all()
    for u in users:
        recent_activities.append({
            "id": f"usr_{u.id}",
            "type": "user",
            "title": f"New User: {u.username}",
            "subtitle": u.email,
            "timestamp": u.created_at.strftime("%b %d, %H:%M")
        })

    # Recent completed sessions
    sessions = db.query(InterviewSession).filter(InterviewSession.status == "completed").order_by(InterviewSession.created_at.desc()).limit(3).all()
    for s in sessions:
        user_obj = db.query(User).filter(User.id == s.user_id).first()
        username = user_obj.username if user_obj else "Unknown"
        recent_activities.append({
            "id": f"sess_{s.id}",
            "type": "interview",
            "title": f"Completed: {s.job_role}",
            "subtitle": f"User: {username} | Score: {s.overall_score}%",
            "timestamp": s.created_at.strftime("%b %d, %H:%M")
        })

    # Sort activities by timestamp
    recent_activities = sorted(recent_activities, key=lambda x: x["timestamp"], reverse=True)

    return {
        "total_users": total_users,
        "total_resumes": total_resumes,
        "total_interviews": total_sessions,
        "average_score": avg_score,
        "recent_activities": recent_activities[:6]
    }

@router.get("/users")
def get_admin_users_list(
    db: Session = Depends(get_db),
    admin_user = Depends(get_current_admin)
):
    users = db.query(User).all()
    output = []
    for u in users:
        resume_count = db.query(Resume).filter(Resume.user_id == u.id).count()
        session_count = db.query(InterviewSession).filter(InterviewSession.user_id == u.id).count()
        output.append({
            "id": u.id,
            "username": u.username,
            "email": u.email,
            "is_admin": u.is_admin,
            "resumes_count": resume_count,
            "sessions_count": session_count,
            "created_at": u.created_at
        })
    return output

@router.post("/knowledge-base")
def add_knowledge_base_question(
    req: KBQuestionAdd,
    admin_user = Depends(get_current_admin)
):
    from app.services.rag_service import rag_service
    success = rag_service.add_questions_to_kb([{
        "question_text": req.question_text,
        "category": req.category,
        "skill": req.skill,
        "difficulty": req.difficulty,
        "expected_answers": req.expected_answers
    }])
    if not success:
        raise HTTPException(status_code=500, detail="Failed to add question to Knowledge Base.")
    return {"detail": "Question added successfully to the Knowledge Base."}
