from app.services.filler_detector import detect_filler_words
from app.services.speech_pacing import analyze_speech_pacing


def score_vocal_confidence(transcript: str, duration_seconds: float, pause_seconds: float = 0.0) -> dict:
    """Combine speaking pace, filler ratio, and pause ratio into a vocal confidence score (0-100)."""
    pacing = analyze_speech_pacing(transcript, duration_seconds)
    fillers = detect_filler_words(transcript)
    pace_score = 100.0 if pacing["pace_label"] == "optimal" else 75.0
    pause_ratio = (pause_seconds / duration_seconds) if duration_seconds > 0 else 0.0
    pause_penalty = min(30.0, pause_ratio * 60.0)
    confidence = max(0.0, round((0.5 * pace_score) + (0.5 * fillers["clarity_score"]) - pause_penalty, 1))
    return {
        "confidence_score": confidence,
        "wpm": pacing["wpm"],
        "pace_label": pacing["pace_label"],
        "clarity_score": fillers["clarity_score"],
    }
