import re
from typing import Dict

FILLER_PATTERNS = ["um", "uh", "like", "basically", "actually", "you know", "sort of"]


def detect_filler_words(transcript: str) -> Dict[str, object]:
    """Count filler words in an interview transcript and compute clarity score."""
    lowered = transcript.lower()
    counts: Dict[str, int] = {}
    total_fillers = 0
    for phrase in FILLER_PATTERNS:
        matches = len(re.findall(r"\b" + re.escape(phrase) + r"\b", lowered))
        if matches:
            counts[phrase] = matches
            total_fillers += matches

    word_count = max(1, len(lowered.split()))
    filler_ratio = round(total_fillers / word_count, 3)
    clarity_score = max(0.0, round(100.0 - (filler_ratio * 200.0), 1))
    return {"total_fillers": total_fillers, "breakdown": counts, "clarity_score": clarity_score}
