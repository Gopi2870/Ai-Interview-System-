# Production Deployment Guide

## 1. Prerequisites
- Docker & Docker Compose v2+
- Configured environment variables in `backend/.env` (see `backend/.env.example`)
- Required API keys for live AI/Voice: `GEMINI_API_KEY` or `OPENAI_API_KEY` (falls back to mock mode if unset)

## 2. Quick Start (Docker Compose)
```bash
docker compose up --build -d
```
- **Backend API:** `http://localhost:8000` (Health: `/health/live`, `/health/ready`)
- **Frontend UI:** `http://localhost:3000`

## 3. Manual Verification
```bash
cd backend && pytest tests/ --ignore=tests/test_api.py -v
cd frontend && npm run lint && npm run build
```
