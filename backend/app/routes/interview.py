import json
from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.schemas import User, Resume, InterviewSession, Question, Response, StartSessionRequest, QuestionSchema, SessionResponseSchema, SubmitAnswerRequest, ResponseEvaluationSchema
from app.services.ai_service import AIService
from app.services.evaluation_service import EvaluationService

router = APIRouter(prefix="/api/interview", tags=["interview"])

@router.post("/start")
def start_interview(
    req: StartSessionRequest, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Retrieve resume if ID provided, or default to the user's latest uploaded resume
    resume_id = req.resume_id
    skills = ["React", "TypeScript", "Python", "FastAPI", "REST APIs", "SQL"]
    projects = []
    
    if not resume_id:
        latest_resume = db.query(Resume).filter(Resume.user_id == current_user.id).order_by(Resume.created_at.desc()).first()
        if latest_resume:
            resume_id = latest_resume.id
            try:
                parsed_dict = json.loads(latest_resume.parsed_data or "{}")
                skills = parsed_dict.get("skills", skills)
                projects = parsed_dict.get("projects", projects)
            except Exception:
                pass
    else:
        resume = db.query(Resume).filter(Resume.id == resume_id, Resume.user_id == current_user.id).first()
        if resume:
            try:
                parsed_dict = json.loads(resume.parsed_data or "{}")
                skills = parsed_dict.get("skills", skills)
                projects = parsed_dict.get("projects", projects)
            except Exception:
                pass

    # Create session in db
    new_session = InterviewSession(
        user_id=current_user.id,
        resume_id=resume_id,
        job_role=req.job_role,
        difficulty=req.difficulty,
        mode=req.mode,
        status="active"
    )
    db.add(new_session)
    db.commit()
    db.refresh(new_session)

    # Generate questions using AI Service
    try:
        # Generates a standard set of 5 questions tailored to resume skills
        ai_questions = AIService.generate_interview_questions(
            skills=skills,
            role=req.job_role,
            difficulty=req.difficulty,
            count=5,
            projects=projects
        )
    except Exception as e:
        # Simple local fallback list if AI service crashes entirely
        ai_questions = AIService._simulate_question_generation(skills, req.job_role, req.difficulty, 5)

    # Insert questions into DB
    db_questions = []
    for q in ai_questions:
        new_q = Question(
            session_id=new_session.id,
            category=q.get("category", "Technical"),
            question_text=q.get("question_text", "Explain your technical background."),
            expected_answers=q.get("expected_answers", ""),
            code_template=q.get("code_template")
        )
        db.add(new_q)
        db_questions.append(new_q)

    db.commit()

    # Format questions response
    return {
        "session_id": new_session.id,
        "job_role": new_session.job_role,
        "difficulty": new_session.difficulty,
        "mode": new_session.mode,
        "questions": [
            {
                "id": q.id,
                "category": q.category,
                "question_text": q.question_text,
                "code_template": q.code_template
            } for q in db_questions
        ]
    }

@router.get("/session/{session_id}/questions")
def get_session_questions(
    session_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(InterviewSession.id == session_id, InterviewSession.user_id == current_user.id).first()
    if not session:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Interview session not found."
        )

    questions = db.query(Question).filter(Question.session_id == session_id).all()
    return [
        {
            "id": q.id,
            "category": q.category,
            "question_text": q.question_text,
            "code_template": q.code_template
        } for q in questions
    ]

@router.post("/submit-answer", response_model=ResponseEvaluationSchema)
def submit_answer(
    req: SubmitAnswerRequest, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    # Fetch question and verify ownership
    question = db.query(Question).filter(Question.id == req.question_id).first()
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found.")

    session = db.query(InterviewSession).filter(
        InterviewSession.id == question.session_id, 
        InterviewSession.user_id == current_user.id
    ).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Access denied.")

    # Check if user already answered this question
    existing_response = db.query(Response).filter(
        Response.session_id == session.id, 
        Response.question_id == question.id
    ).first()
    if existing_response:
        db.delete(existing_response)
        db.commit()

    # Evaluate using AI Service
    eval_data = AIService.evaluate_response(question.question_text, question.category, req.answer_text)

    # Save user response & AI evaluation to database
    db_response = Response(
        session_id=session.id,
        question_id=question.id,
        response_text=req.answer_text,
        duration_seconds=req.duration_seconds,
        evaluation_technical=eval_data.get("evaluation_technical", 0),
        evaluation_communication=eval_data.get("evaluation_communication", 0),
        evaluation_problem_solving=eval_data.get("evaluation_problem_solving", 0),
        evaluation_subject=eval_data.get("evaluation_subject", 0),
        evaluation_confidence=eval_data.get("evaluation_confidence", 0),
        explanation=eval_data.get("explanation", ""),
        suggestions=eval_data.get("suggestions", "")
    )
    db.add(db_response)
    db.commit()
    db.refresh(db_response)

    return {
        "question_id": question.id,
        "response_text": db_response.response_text,
        "evaluation_technical": db_response.evaluation_technical,
        "evaluation_communication": db_response.evaluation_communication,
        "evaluation_problem_solving": db_response.evaluation_problem_solving,
        "evaluation_subject": db_response.evaluation_subject,
        "evaluation_confidence": db_response.evaluation_confidence,
        "explanation": db_response.explanation,
        "suggestions": db_response.suggestions
    }

@router.post("/session/{session_id}/skip")
def skip_question(
    session_id: int, 
    question_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(InterviewSession.id == session_id, InterviewSession.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found.")

    question = db.query(Question).filter(Question.id == question_id, Question.session_id == session_id).first()
    if not question:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Question not found in this session.")

    # Create dummy response indicating skipped
    db_response = Response(
        session_id=session_id,
        question_id=question_id,
        response_text="[Question Skipped]",
        duration_seconds=0,
        evaluation_technical=0,
        evaluation_communication=0,
        evaluation_problem_solving=0,
        evaluation_subject=0,
        evaluation_confidence=0,
        explanation="Candidate chose to skip this question.",
        suggestions="Ensure you attempt every question to practice formulation under pressure."
    )
    db.add(db_response)
    db.commit()

    return {"detail": "Question skipped successfully."}

@router.post("/session/{session_id}/end")
def end_interview(
    session_id: int, 
    db: Session = Depends(get_db), 
    current_user: User = Depends(get_current_user)
):
    session = db.query(InterviewSession).filter(InterviewSession.id == session_id, InterviewSession.user_id == current_user.id).first()
    if not session:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Session not found.")

    # Compute final metrics using EvaluationService and mark session as completed
    report = EvaluationService.compile_session_report(db, session_id)
    return report
