from app.services.skill_gap import generate_skill_gap_plan


def test_skill_gap_plan():
    plan = generate_skill_gap_plan(["python"], ["python", "docker", "graphql"])
    assert plan["missing_skills"] == ["docker", "graphql"]
    assert len(plan["recommendations"]) == 2
    assert "Docker Compose" in plan["recommendations"][0]["action"]
