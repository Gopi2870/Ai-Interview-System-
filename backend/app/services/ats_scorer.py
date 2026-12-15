import re
from typing import Dict, List


def score_ats_compatibility(resume_text: str) -> Dict[str, object]:
    """Compute an ATS readiness score (0-100) and actionable suggestions."""
    score = 0
    suggestions: List[str] = []
    lowered = resume_text.lower()

    if re.search(r"[\w.+-]+@[\w-]+\.[\w.-]+", resume_text):
        score += 20
    else:
        suggestions.append("Include a valid contact email address.")

    for section in ("experience", "education", "skills"):
        if section in lowered:
            score += 20
        else:
            suggestions.append(f"Add a clear '{section.title()}' section.")

    word_count = len(resume_text.split())
    if 150 <= word_count <= 1200:
        score += 20
    else:
        suggestions.append("Keep resume length between 150 and 1200 words for optimal ATS parsing.")

    return {"score": score, "suggestions": suggestions}
