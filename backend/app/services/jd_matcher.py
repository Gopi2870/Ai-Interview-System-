from typing import Dict, List
from app.services.skill_extractor import extract_skills


def match_resume_to_jd(resume_text: str, jd_text: str) -> Dict[str, object]:
    """Compare skills between a candidate resume and a target job description."""
    resume_skills = set(extract_skills(resume_text))
    jd_skills = extract_skills(jd_text)
    if not jd_skills:
        return {"match_percent": 100.0, "matched": [], "missing": []}

    matched: List[str] = [s for s in jd_skills if s in resume_skills]
    missing: List[str] = [s for s in jd_skills if s not in resume_skills]
    match_percent = round((len(matched) / len(jd_skills)) * 100, 1)
    return {"match_percent": match_percent, "matched": matched, "missing": missing}
