from typing import Dict


def analyze_speech_pacing(transcript: str, duration_seconds: float) -> Dict[str, object]:
    """Calculate words per minute (WPM) and classify speaking pace."""
    words = [w for w in transcript.strip().split() if w]
    if duration_seconds <= 0:
        return {"word_count": len(words), "wpm": 0.0, "pace_label": "unknown"}

    wpm = round((len(words) / duration_seconds) * 60.0, 1)
    if wpm < 105:
        label = "slow"
    elif wpm <= 160:
        label = "optimal"
    else:
        label = "fast"

    return {"word_count": len(words), "wpm": wpm, "pace_label": label}
