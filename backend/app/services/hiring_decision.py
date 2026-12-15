def recommend_hiring_decision(overall_score: float, min_dimension_score: float) -> str:
    """Determine hiring bar recommendation from overall and floor dimension scores."""
    if overall_score >= 88.0 and min_dimension_score >= 75.0:
        return "Strong Hire"
    if overall_score >= 75.0 and min_dimension_score >= 60.0:
        return "Hire"
    if overall_score >= 60.0:
        return "Lean Hire"
    return "No Hire"
