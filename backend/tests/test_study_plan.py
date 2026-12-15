from app.services.study_plan import generate_study_plan


def test_generate_study_plan():
    plan = generate_study_plan(["caching", "sql"], weeks=4)
    assert len(plan) == 4
    assert plan[0]["focus_topic"] == "caching"
    assert plan[1]["focus_topic"] == "sql"
