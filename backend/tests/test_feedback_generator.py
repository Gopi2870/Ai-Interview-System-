from app.services.feedback_generator import generate_dimension_feedback


def test_generate_dimension_feedback():
    fb = generate_dimension_feedback({"technical": 88.0, "communication": 62.0, "behavioral": 75.0})
    assert len(fb["strengths"]) == 1
    assert "Technical" in fb["strengths"][0]
    assert len(fb["growth_areas"]) == 1
    assert "Communication" in fb["growth_areas"][0]
