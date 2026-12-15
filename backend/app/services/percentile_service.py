from typing import List


def compute_percentile(score: float, cohort_scores: List[float]) -> float:
    """Calculate the candidate's percentile rank (0-100) against a cohort."""
    if not cohort_scores:
        return 100.0
    below_or_equal = sum(1 for s in cohort_scores if s <= score)
    return round((below_or_equal / len(cohort_scores)) * 100.0, 1)
