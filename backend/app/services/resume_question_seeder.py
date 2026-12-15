from typing import List
from app.services.skill_extractor import extract_skills


def seed_questions_from_resume(resume_text: str, limit: int = 3) -> List[str]:
    """Generate personalized technical interview questions from extracted resume skills."""
    skills = extract_skills(resume_text)
    if not skills:
        return ["Walk me through the most complex system you have built recently."]
    return [
        f"Your resume highlights {skill}. What production challenge did you solve with {skill}, and what trade-offs did you make?"
        for skill in skills[:limit]
    ]
