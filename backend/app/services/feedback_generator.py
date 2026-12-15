from typing import Dict, List


def generate_dimension_feedback(scores: Dict[str, float]) -> Dict[str, List[str]]:
    """Derive strengths (>= 80) and growth areas (< 70) from dimension scores."""
    strengths: List[str] = []
    growth_areas: List[str] = []
    for dim, val in scores.items():
        label = dim.replace("_", " ").title()
        if val >= 80.0:
            strengths.append(f"Strong {label} performance ({val}/100).")
        elif val < 70.0:
            growth_areas.append(f"Improve {label} depth and clarity ({val}/100).")
    return {"strengths": strengths, "growth_areas": growth_areas}
