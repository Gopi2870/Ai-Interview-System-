from app.services.system_design_service import evaluate_system_design


def test_evaluate_system_design():
    answer = "We put a load balancer in front, use Redis cache with TTL, and configure replication and metrics."
    res = evaluate_system_design(answer)
    assert res["score"] == 100.0
    assert res["missing_pillars"] == []
