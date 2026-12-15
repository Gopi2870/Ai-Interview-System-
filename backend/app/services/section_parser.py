import re
from typing import Dict, List

SECTION_HEADERS = ("summary", "experience", "education", "skills", "projects")


def split_resume_sections(resume_text: str) -> Dict[str, str]:
    """Split raw resume text into normalized section buckets."""
    sections: Dict[str, List[str]] = {"header": []}
    current = "header"
    for line in resume_text.splitlines():
        normalized = re.sub(r"[^a-z]", "", line.strip().lower())
        if normalized in SECTION_HEADERS:
            current = normalized
            sections.setdefault(current, [])
        else:
            sections[current].append(line.strip())
    return {k: "\n".join(v).strip() for k, v in sections.items() if any(v)}
