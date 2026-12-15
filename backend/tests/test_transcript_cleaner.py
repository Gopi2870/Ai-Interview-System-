from app.services.transcript_cleaner import clean_transcript


def test_clean_transcript():
    assert clean_transcript("  we   used redis , and fastapi  ") == "We used redis, and fastapi."
    assert clean_transcript("   ") == ""
