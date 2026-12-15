# System Architecture — AI Interview Coach

## High-Level Overview
```
┌─────────────────────────┐      HTTP / REST / WS      ┌──────────────────────────────┐
│   React 19 + Vite UI    │ ◄────────────────────────► │   FastAPI Backend            │
│   (frontend/src/)       │                            │   (backend/app/main.py)      │
│   - Pages & Components  │                            │   - Routes (auth, resume,    │
│   - AuthContext         │                            │     interview, report, admin)│
│   - ThemeContext        │                            │   - Services (ai, rag,       │
│   - Monaco Editor       │                            │     resume, evaluation)      │
└─────────────────────────┘                            └──────────────┬───────────────┘
                                                                      │
                                         ┌────────────────────────────┼────────────────────────────┐
                                         ▼                            ▼                            ▼
                              ┌────────────────────┐      ┌────────────────────┐      ┌────────────────────┐
                              │  SQLite / SQL DB   │      │  ChromaDB Vector   │      │  LLM Providers     │
                              │  (SQLAlchemy ORM)  │      │  Store (RAG)       │      │  (Gemini / OpenAI) │
                              └────────────────────┘      └────────────────────┘      └────────────────────┘
```

## Backend (`backend/app/`)
- `core/config.py`: Pydantic `Settings` loading `.env` variables.
- `core/database.py`: SQLAlchemy engine, `SessionLocal`, `Base`, `get_db`.
- `core/security.py`: Password hashing (`passlib`) and JWT token creation/verification (`pyjwt`).
- `models/schemas.py`: SQLAlchemy ORM models and Pydantic request/response schemas.
- `routes/`: `auth.py`, `resume.py`, `interview.py`, `report.py`, `admin.py`.
- `services/`: `ai_service.py`, `rag_service.py`, `resume_service.py`, `evaluation_service.py`.

## Frontend (`frontend/src/`)
- `pages/`: `LandingPage`, `Login`, `Signup`, `Dashboard`, `ResumeUpload`, `InterviewRoom`, `InterviewHistory`, `ReportPage`, `AnalyticsPage`, `CandidateProfile`, `Settings`, `AdminPanel`.
- `components/`: `Navbar`, `Sidebar`, `GlassCard`, `Background`, `AnimatedText`, `VoiceWaveform`.
- `services/api.ts`: Centralized API client.
