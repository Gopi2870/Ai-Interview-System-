from app.services.subscription_service import has_plan_feature


def test_subscription_feature_gates():
    assert has_plan_feature("free", "basic_interview") is True
    assert has_plan_feature("free", "coding_lab") is False
    assert has_plan_feature("pro", "voice_analysis") is True
    assert has_plan_feature("enterprise", "custom_sso") is True
