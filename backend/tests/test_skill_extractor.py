from app.services.skill_extractor import extract_skills


def test_extract_skills():
    text = "Senior engineer experienced in Python, FastAPI, React, TypeScript, and Docker."
    skills = extract_skills(text)
    assert skills == ["python", "typescript", "react", "fastapi", "docker"]
