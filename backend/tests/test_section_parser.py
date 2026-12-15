from app.services.section_parser import split_resume_sections


def test_split_resume_sections():
    raw = "Alice Doe\nSummary\nBackend dev\nSkills\nPython, FastAPI\nExperience\nAcme Corp"
    parsed = split_resume_sections(raw)
    assert parsed["header"] == "Alice Doe"
    assert parsed["summary"] == "Backend dev"
    assert parsed["skills"] == "Python, FastAPI"
    assert parsed["experience"] == "Acme Corp"
