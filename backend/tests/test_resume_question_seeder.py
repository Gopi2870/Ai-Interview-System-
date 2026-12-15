from app.services.resume_question_seeder import seed_questions_from_resume


def test_seed_questions_from_resume():
    qs = seed_questions_from_resume("Experience with Python, FastAPI, Docker, and Redis.", limit=2)
    assert len(qs) == 2
    assert "python" in qs[0].lower()
    assert "fastapi" in qs[1].lower()

    fallback = seed_questions_from_resume("No technical keywords here.")
    assert len(fallback) == 1
