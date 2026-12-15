from app.services.followup_service import FollowupQuestionGenerator


def test_followup_triggered_for_short_answer():
    gen = FollowupQuestionGenerator()
    fu = gen.generate_followup("Explain caching.", "We used Redis.", topic="caching")
    assert fu is not None
    assert "trade-offs" in fu


def test_no_followup_for_detailed_answer():
    gen = FollowupQuestionGenerator()
    detailed = " ".join(["word"] * 25)
    assert gen.generate_followup("Explain caching.", detailed) is None
