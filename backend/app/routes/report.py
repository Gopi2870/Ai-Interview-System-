import json
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.schemas import User, Resume, InterviewSession, Question, Response, PerformanceReportSchema
from typing import Dict, Any, List

router = APIRouter(prefix="/api/report", tags=["report"])

@router.get("/session/{session_id}", response_model=PerformanceReportSchema)
def get_session_report(
    session_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(
        InterviewSession.id == session_id, 
        InterviewSession.user_id == current_user.id
    ).first()
    
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Performance report not found."
        )

    # Fetch responses and questions
    responses = db.query(Response).filter(Response.session_id == session_id).all()
    
    evaluations = []
    for r in responses:
        evaluations.append({
            "question_id": r.question_id,
            "response_text": r.response_text,
            "evaluation_technical": r.evaluation_technical,
            "evaluation_communication": r.evaluation_communication,
            "evaluation_problem_solving": r.evaluation_problem_solving,
            "evaluation_subject": r.evaluation_subject,
            "evaluation_confidence": r.evaluation_confidence,
            "explanation": r.explanation or "",
            "suggestions": r.suggestions or ""
        })

    try:
        strengths = json.loads(session.strengths or "[]")
        weaknesses = json.loads(session.weaknesses or "[]")
        resources = json.loads(session.learning_resources or "[]")
    except Exception:
        strengths = ["Technical formulation details"]
        weaknesses = ["Problem complexity evaluation"]
        resources = []

    return {
        "session_id": session.id,
        "job_role": session.job_role,
        "difficulty": session.difficulty,
        "mode": session.mode,
        "overall_score": session.overall_score or 0.0,
        "strengths": strengths,
        "weaknesses": weaknesses,
        "learning_resources": resources,
        "evaluations": evaluations,
        "created_at": session.created_at
    }

@router.get("/history")
def get_interview_history(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    sessions = db.query(InterviewSession).filter(
        InterviewSession.user_id == current_user.id
    ).order_by(InterviewSession.created_at.desc()).all()

    output = []
    for s in sessions:
        # Get count of questions answered
        q_count = db.query(Question).filter(Question.session_id == s.id).count()
        r_count = db.query(Response).filter(Response.session_id == s.id).count()
        
        output.append({
            "id": s.id,
            "job_role": s.job_role,
            "difficulty": s.difficulty,
            "mode": s.mode,
            "status": s.status,
            "overall_score": s.overall_score or 0.0,
            "questions_count": q_count,
            "answers_count": r_count,
            "created_at": s.created_at
        })
    return output

@router.get("/dashboard")
def get_dashboard_summary(
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Fetch all user sessions
    sessions = db.query(InterviewSession).filter(
        InterviewSession.user_id == current_user.id,
        InterviewSession.status == "completed"
    ).order_by(InterviewSession.created_at.asc()).all()

    total_interviews = len(sessions)
    
    # Calculate scores
    scores = [s.overall_score for s in sessions if s.overall_score]
    avg_score = round(sum(scores) / len(scores), 1) if scores else 0.0
    best_score = max(scores) if scores else 0.0

    # Get Resume details
    resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).first()
    resume_score = resume.resume_score if resume else 0

    # Calculate Improvement Index (difference between latest and oldest interview)
    improvement_index = 0.0
    if len(scores) >= 2:
        improvement_index = round(scores[-1] - scores[0], 1)

    # 1. Performance Trend (Recharts Line chart format)
    performance_trend = []
    for idx, s in enumerate(sessions):
        performance_trend.append({
            "name": f"Session {idx + 1}",
            "score": s.overall_score,
            "role": s.job_role,
            "date": s.created_at.strftime("%b %d")
        })

    # If no data, populate with initial template details
    if not performance_trend:
        performance_trend = [
            {"name": "Session 1", "score": 0.0, "role": "N/A", "date": "N/A"}
        ]

    # 2. Skill-wise Performance (Radar Chart format)
    # Aggregated averages across all responses
    all_responses = db.query(Response).join(InterviewSession).filter(
        InterviewSession.user_id == current_user.id
    ).all()

    avg_tech = 0.0
    avg_comm = 0.0
    avg_prob = 0.0
    avg_subj = 0.0
    avg_conf = 0.0

    if all_responses:
        r_count = len(all_responses)
        avg_tech = round(sum(r.evaluation_technical or 0 for r in all_responses) / r_count, 1)
        avg_comm = round(sum(r.evaluation_communication or 0 for r in all_responses) / r_count, 1)
        avg_prob = round(sum(r.evaluation_problem_solving or 0 for r in all_responses) / r_count, 1)
        avg_subj = round(sum(r.evaluation_subject or 0 for r in all_responses) / r_count, 1)
        avg_conf = round(sum(r.evaluation_confidence or 0 for r in all_responses) / r_count, 1)

    skill_performance = [
        {"subject": "Technical", "score": avg_tech * 10, "fullMark": 100},
        {"subject": "Communication", "score": avg_comm * 10, "fullMark": 100},
        {"subject": "Problem Solving", "score": avg_prob * 10, "fullMark": 100},
        {"subject": "Subject Knowledge", "score": avg_subj * 10, "fullMark": 100},
        {"subject": "Confidence", "score": avg_conf * 10, "fullMark": 100}
    ]

    # 3. Recent Activities Panel
    recent_activities = []
    # Fetch resumes
    resumes = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).limit(3).all()
    for r in resumes:
        recent_activities.append({
            "id": f"res_{r.id}",
            "type": "resume",
            "title": "Uploaded Resume",
            "subtitle": r.filename,
            "timestamp": r.created_at.strftime("%b %d, %I:%M %p")
        })

    # Fetch recent sessions
    for s in sessions[-3:]:
        recent_activities.append({
            "id": f"sess_{s.id}",
            "type": "interview",
            "title": f"Mock Interview Completed",
            "subtitle": f"{s.job_role} ({s.difficulty}) - Score: {s.overall_score}%",
            "timestamp": s.created_at.strftime("%b %d, %I:%M %p")
        })

    # Sort activities by timestamp desc
    recent_activities = sorted(recent_activities, key=lambda x: x["timestamp"], reverse=True)

    return {
        "cards": {
            "total_interviews": total_interviews,
            "average_score": avg_score,
            "best_score": best_score,
            "resume_score": resume_score,
            "improvement_index": improvement_index
        },
        "charts": {
            "performance_trend": performance_trend,
            "skill_performance": skill_performance,
            "confidence_scores": [
                {"name": "Average", "value": avg_conf * 10},
                {"name": "Target", "value": 90}
            ],
            "communication_scores": [
                {"name": "Average", "value": avg_comm * 10},
                {"name": "Target", "value": 90}
            ]
        },
        "recent_activities": recent_activities[:5]
    }
