from app.services.jd_matcher import match_resume_to_jd


def test_jd_matcher():
    resume = "Built APIs with Python, FastAPI, and PostgreSQL."
    jd = "Looking for Python, FastAPI, Docker, and Kubernetes skills."
    res = match_resume_to_jd(resume, jd)
    assert res["match_percent"] == 50.0
    assert res["matched"] == ["python", "fastapi"]
    assert res["missing"] == ["docker", "kubernetes"]
