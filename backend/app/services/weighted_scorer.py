from typing import Dict

DEFAULT_WEIGHTS: Dict[str, float] = {
    "technical": 0.40,
    "problem_solving": 0.25,
    "communication": 0.20,
    "behavioral": 0.15,
}


def compute_weighted_score(scores: Dict[str, float], weights: Dict[str, float] | None = None) -> float:
    """Compute weighted overall score (0-100) across interview dimensions."""
    w = weights or DEFAULT_WEIGHTS
    total_weight = sum(w.values())
    if total_weight <= 0:
        raise ValueError("Total weight must be positive.")
    weighted_sum = sum(scores.get(dim, 0.0) * weight for dim, weight in w.items())
    return round(weighted_sum / total_weight, 1)
