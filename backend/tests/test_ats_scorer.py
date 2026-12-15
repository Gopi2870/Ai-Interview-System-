from app.services.ats_scorer import score_ats_compatibility


def test_ats_scorer_complete_resume():
    resume = "alice@example.com\nExperience\nEducation\nSkills\n" + " ".join(["worked"] * 160)
    res = score_ats_compatibility(resume)
    assert res["score"] == 100
    assert res["suggestions"] == []


def test_ats_scorer_incomplete_resume():
    res = score_ats_compatibility("Short bio only")
    assert res["score"] == 0
    assert len(res["suggestions"]) == 5
