from typing import Dict

STAR_MARKERS = {
    "situation": ("when", "during", "at my previous", "while working", "project"),
    "task": ("responsible", "goal", "needed to", "assigned", "objective"),
    "action": ("i built", "i designed", "i led", "implemented", "refactored", "migrated"),
    "result": ("reduced", "increased", "saved", "improved", "%", "outcome", "result"),
}


def evaluate_star_response(answer: str) -> Dict[str, object]:
    """Score a behavioral answer against the Situation-Task-Action-Result rubric."""
    lowered = answer.lower()
    detected = {
        part: any(marker in lowered for marker in markers)
        for part, markers in STAR_MARKERS.items()
    }
    score = round((sum(1 for v in detected.values() if v) / 4.0) * 100.0, 1)
    missing = [part for part, ok in detected.items() if not ok]
    return {"star_score": score, "components": detected, "missing": missing}
