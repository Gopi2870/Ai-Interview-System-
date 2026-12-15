from app.services.weighted_scorer import compute_weighted_score


def test_compute_weighted_score():
    scores = {"technical": 90.0, "problem_solving": 80.0, "communication": 85.0, "behavioral": 70.0}
    assert compute_weighted_score(scores) == 83.5
