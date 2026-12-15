from datetime import datetime
from typing import Optional, List, Dict, Any
from pydantic import BaseModel, EmailStr, Field
from sqlalchemy import Column, Integer, String, Text, Float, DateTime, ForeignKey, Boolean
from sqlalchemy.orm import relationship
from app.core.database import Base

# ==========================================
# SQLALCHEMY DATABASE MODELS
# ==========================================

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(50), unique=True, nullable=False, index=True)
    email = Column(String(100), unique=True, nullable=False, index=True)
    password_hash = Column(String(255), nullable=False)
    is_admin = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

    resumes = relationship("Resume", back_populates="user", cascade="all, delete-orphan")
    sessions = relationship("InterviewSession", back_populates="user", cascade="all, delete-orphan")


class Resume(Base):
    __tablename__ = "resumes"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    filename = Column(String(255), nullable=False)
    filepath = Column(String(255), nullable=False)
    parsed_data = Column(Text, nullable=True)  # JSON String of extracted resume details
    ats_score = Column(Integer, default=0)
    resume_score = Column(Integer, default=0)
    suggestions = Column(Text, nullable=True)  # JSON String of improvement tips
    missing_skills = Column(Text, nullable=True)  # JSON String of missing skills
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="resumes")
    sessions = relationship("InterviewSession", back_populates="resume")


class InterviewSession(Base):
    __tablename__ = "interview_sessions"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id", ondelete="CASCADE"), nullable=False)
    resume_id = Column(Integer, ForeignKey("resumes.id", ondelete="SET NULL"), nullable=True)
    job_role = Column(String(100), nullable=False)
    difficulty = Column(String(50), nullable=False) # Beginner, Intermediate, Advanced
    mode = Column(String(50), default="text") # text or voice
    status = Column(String(50), default="active") # active, completed
    overall_score = Column(Float, default=0.0)
    strengths = Column(Text, nullable=True)  # JSON String or Text
    weaknesses = Column(Text, nullable=True)  # JSON String or Text
    learning_resources = Column(Text, nullable=True)  # JSON String list of recommendations
    created_at = Column(DateTime, default=datetime.utcnow)

    user = relationship("User", back_populates="sessions")
    resume = relationship("Resume", back_populates="sessions")
    questions = relationship("Question", back_populates="session", cascade="all, delete-orphan")
    responses = relationship("Response", back_populates="session", cascade="all, delete-orphan")


class Question(Base):
    __tablename__ = "questions"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False)
    category = Column(String(100), nullable=False) # Technical, Behavioral, Scenario, Coding, System Design
    question_text = Column(Text, nullable=False)
    expected_answers = Column(Text, nullable=True)
    code_template = Column(Text, nullable=True) # Used for coding exercises
    created_at = Column(DateTime, default=datetime.utcnow)

    session = relationship("InterviewSession", back_populates="questions")
    responses = relationship("Response", back_populates="question", cascade="all, delete-orphan")


class Response(Base):
    __tablename__ = "responses"

    id = Column(Integer, primary_key=True, index=True)
    session_id = Column(Integer, ForeignKey("interview_sessions.id", ondelete="CASCADE"), nullable=False)
    question_id = Column(Integer, ForeignKey("questions.id", ondelete="CASCADE"), nullable=False)
    response_text = Column(Text, nullable=False)
    duration_seconds = Column(Integer, default=0)
    
    # AI Evaluation Scores
    evaluation_technical = Column(Integer, default=0)
    evaluation_communication = Column(Integer, default=0)
    evaluation_problem_solving = Column(Integer, default=0)
    evaluation_subject = Column(Integer, default=0)
    evaluation_confidence = Column(Integer, default=0)
    explanation = Column(Text, nullable=True)
    suggestions = Column(Text, nullable=True)
    
    created_at = Column(DateTime, default=datetime.utcnow)

    session = relationship("InterviewSession", back_populates="responses")
    question = relationship("Question", back_populates="responses")


# ==========================================
# PYDANTIC SCHEMAS
# ==========================================

# Auth Schemas
class UserRegister(BaseModel):
    username: str = Field(..., min_length=3, max_length=50)
    email: EmailStr
    password: str = Field(..., min_length=6)

class UserLogin(BaseModel):
    email: EmailStr
    password: str

class GoogleLoginReq(BaseModel):
    credential: str

class Token(BaseModel):
    access_token: str
    token_type: str
    username: str
    email: str
    is_admin: bool

# Resume Schemas
class ResumeResponseSchema(BaseModel):
    id: int
    filename: str
    ats_score: int
    resume_score: int
    parsed_data: Dict[str, Any]
    suggestions: List[str]
    missing_skills: List[str]
    created_at: datetime
    class Config:
        from_attributes = True

# Session & Question Schemas
class StartSessionRequest(BaseModel):
    resume_id: Optional[int] = None
    job_role: str
    difficulty: str
    mode: str = "text"

class QuestionSchema(BaseModel):
    id: int
    category: str
    question_text: str
    code_template: Optional[str] = None
    class Config:
        from_attributes = True

class SessionResponseSchema(BaseModel):
    id: int
    job_role: str
    difficulty: str
    mode: str
    status: str
    overall_score: float
    created_at: datetime
    class Config:
        from_attributes = True

# Answer & Response Schemas
class SubmitAnswerRequest(BaseModel):
    question_id: int
    answer_text: str
    duration_seconds: int = 0

class ResponseEvaluationSchema(BaseModel):
    question_id: int
    response_text: str
    evaluation_technical: int
    evaluation_communication: int
    evaluation_problem_solving: int
    evaluation_subject: int
    evaluation_confidence: int
    explanation: str
    suggestions: str
    class Config:
        from_attributes = True

# Performance Report Schemas
class PerformanceReportSchema(BaseModel):
    session_id: int
    job_role: str
    difficulty: str
    mode: str
    overall_score: float
    strengths: List[str]
    weaknesses: List[str]
    learning_resources: List[Dict[str, str]]
    evaluations: List[ResponseEvaluationSchema]
    created_at: datetime

# Admin Schemas
class AdminStatsResponse(BaseModel):
    total_users: int
    total_interviews: int
    total_resumes: int
    average_score: float
    recent_activities: List[Dict[str, Any]]

class KBQuestionAdd(BaseModel):
    question_text: str
    category: str
    skill: str
    difficulty: str
    expected_answers: Optional[str] = ""
