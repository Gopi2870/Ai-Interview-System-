import re
from typing import Dict


def estimate_experience_level(resume_text: str, current_year: int = 2026) -> Dict[str, object]:
    """Estimate total years of experience and seniority tier from year ranges."""
    ranges = re.findall(r"(20\d{2}|19\d{2})\s*[-–]\s*(20\d{2}|present|current)", resume_text, re.IGNORECASE)
    years = 0
    for start_s, end_s in ranges:
        start = int(start_s)
        end = current_year if end_s.lower() in {"present", "current"} else int(end_s)
        if end >= start:
            years += end - start

    if years >= 7:
        tier = "senior"
    elif years >= 3:
        tier = "mid"
    else:
        tier = "junior"

    return {"estimated_years": years, "seniority_tier": tier}
