# Existing Features Inventory

## Backend APIs (`backend/app/routes/`)
- **Health Check:** `GET /` — returns service status and database dialect.
- **Auth (`auth.py`):** User registration, login, JWT token issuance.
- **Resume (`resume.py`):** Resume file upload (PDF/DOCX), text extraction, storage in `uploads/`.
- **Interview (`interview.py`):** Interview session creation, question generation, answer submission.
- **Report (`report.py`):** Interview evaluation and report retrieval.
- **Admin (`admin.py`):** Admin management endpoints.

## Frontend Pages (`frontend/src/pages/`)
- `LandingPage.tsx` — Marketing/entry landing page with animated text and glassmorphic UI.
- `Login.tsx` & `Signup.tsx` — Authentication forms.
- `Dashboard.tsx` — Main user dashboard.
- `ResumeUpload.tsx` — Resume upload interface.
- `InterviewRoom.tsx` — Interactive interview session room with `VoiceWaveform`.
- `InterviewHistory.tsx` — Past interview sessions list.
- `ReportPage.tsx` — Detailed interview feedback view.
- `AnalyticsPage.tsx` — Performance charts (`recharts`).
- `CandidateProfile.tsx`, `Settings.tsx`, `AdminPanel.tsx` — Profile, preferences, and admin views.
