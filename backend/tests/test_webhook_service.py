from app.services.webhook_service import sign_webhook_payload, verify_webhook_signature


def test_webhook_hmac_signing():
    payload = {"event": "interview.completed", "session_id": "s-1"}
    sig = sign_webhook_payload(payload, "whsec_test")
    assert verify_webhook_signature(payload, "whsec_test", sig) is True
    assert verify_webhook_signature(payload, "wrong", sig) is False
