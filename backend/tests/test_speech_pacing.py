from app.services.speech_pacing import analyze_speech_pacing


def test_speech_pacing():
    res = analyze_speech_pacing(" ".join(["word"] * 130), duration_seconds=60.0)
    assert res["wpm"] == 130.0
    assert res["pace_label"] == "optimal"
    assert analyze_speech_pacing("hi", 0.0)["pace_label"] == "unknown"
