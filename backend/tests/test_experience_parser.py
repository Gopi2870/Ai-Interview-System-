from app.services.experience_parser import estimate_experience_level


def test_estimate_experience_level():
    text = "Software Engineer 2020 - 2023\nSenior Engineer 2023 - Present"
    res = estimate_experience_level(text, current_year=2026)
    assert res["estimated_years"] == 6
    assert res["seniority_tier"] == "mid"

    senior_text = "Engineer 2018 - 2026"
    assert estimate_experience_level(senior_text, current_year=2026)["seniority_tier"] == "senior"
