from app.services.filler_detector import detect_filler_words


def test_detect_filler_words():
    res = detect_filler_words("Um, I actually built a service that, like, scales well.")
    assert res["total_fillers"] == 3
    assert res["breakdown"] == {"um": 1, "like": 1, "actually": 1}
    assert res["clarity_score"] < 100.0
