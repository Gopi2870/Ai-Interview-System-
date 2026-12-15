from app.services.hiring_decision import recommend_hiring_decision


def test_recommend_hiring_decision():
    assert recommend_hiring_decision(90.0, 80.0) == "Strong Hire"
    assert recommend_hiring_decision(80.0, 65.0) == "Hire"
    assert recommend_hiring_decision(65.0, 50.0) == "Lean Hire"
    assert recommend_hiring_decision(50.0, 40.0) == "No Hire"
