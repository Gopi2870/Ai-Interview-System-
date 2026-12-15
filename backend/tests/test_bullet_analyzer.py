from app.services.bullet_analyzer import analyze_resume_bullets


def test_analyze_resume_bullets():
    bullets = [
        "- Reduced API p95 latency by 45% using Redis caching",
        "- Worked on backend services",
    ]
    res = analyze_resume_bullets(bullets)
    assert res["total"] == 2
    assert res["quantified_count"] == 1
    assert res["strong_verb_count"] == 1
    assert res["weak_bullets"] == ["Worked on backend services"]
