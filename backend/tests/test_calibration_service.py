from app.services.calibration_service import calibrate_score


def test_calibrate_score():
    assert calibrate_score(80.0, interviewer_strictness=5) == 85.0
    assert calibrate_score(80.0, interviewer_strictness=1) == 75.0
    assert calibrate_score(98.0, interviewer_strictness=5) == 100.0
