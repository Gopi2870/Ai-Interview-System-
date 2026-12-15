import re
from typing import Dict, List

STRONG_VERBS = {"architected", "built", "reduced", "increased", "optimized", "launched", "led", "automated"}


def analyze_resume_bullets(bullets: List[str]) -> Dict[str, object]:
    """Check resume bullets for strong action verbs and quantified metrics."""
    quantified = 0
    strong_starts = 0
    weak_bullets: List[str] = []

    for bullet in bullets:
        cleaned = bullet.strip().lstrip("-• ").strip()
        if not cleaned:
            continue
        first_word = cleaned.split()[0].lower()
        has_metric = bool(re.search(r"\d+%|\$\d+|\d+x|\b\d{2,}\b", cleaned))
        has_verb = first_word in STRONG_VERBS
        if has_metric:
            quantified += 1
        if has_verb:
            strong_starts += 1
        if not (has_metric and has_verb):
            weak_bullets.append(cleaned)

    return {
        "total": len([b for b in bullets if b.strip()]),
        "quantified_count": quantified,
        "strong_verb_count": strong_starts,
        "weak_bullets": weak_bullets,
    }
