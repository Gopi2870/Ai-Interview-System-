def calibrate_score(raw_score: float, interviewer_strictness: int = 3) -> float:
    """Normalize raw score slightly for interviewer strictness (1=lenient, 5=strict)."""
    adjustment = (interviewer_strictness - 3) * 2.5
    calibrated = raw_score + adjustment
    return round(max(0.0, min(100.0, calibrated)), 1)
