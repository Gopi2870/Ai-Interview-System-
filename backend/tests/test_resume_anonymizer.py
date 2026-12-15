from app.services.resume_anonymizer import anonymize_resume


def test_anonymize_resume():
    raw = "Contact: alice@example.com | +1 555-234-5678 | https://github.com/alice"
    out = anonymize_resume(raw)
    assert "[EMAIL_REDACTED]" in out
    assert "[PHONE_REDACTED]" in out
    assert "[URL_REDACTED]" in out
    assert "alice@example.com" not in out
