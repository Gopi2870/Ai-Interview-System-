from app.services.vocal_confidence import score_vocal_confidence


def test_score_vocal_confidence():
    transcript = " ".join(["architecture"] * 130)
    res = score_vocal_confidence(transcript, duration_seconds=60.0, pause_seconds=3.0)
    assert res["pace_label"] == "optimal"
    assert res["confidence_score"] >= 90.0
