import re
from typing import List

KNOWN_SKILLS = [
    "python", "typescript", "javascript", "react", "fastapi", "django",
    "sql", "postgresql", "redis", "docker", "kubernetes", "aws",
    "machine learning", "langchain", "chromadb", "git",
]


def extract_skills(text: str) -> List[str]:
    """Extract normalized technical skills found in resume or JD text."""
    lowered = text.lower()
    found: List[str] = []
    for skill in KNOWN_SKILLS:
        pattern = r"\b" + re.escape(skill) + r"\b"
        if re.search(pattern, lowered):
            found.append(skill)
    return found
