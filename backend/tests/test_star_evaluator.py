from app.services.star_evaluator import evaluate_star_response


def test_evaluate_star_response():
    ans = "During an outage at my previous company, my goal was to restore API uptime. I implemented circuit breakers, which reduced errors by 80%."
    res = evaluate_star_response(ans)
    assert res["star_score"] == 100.0
    assert res["missing"] == []
