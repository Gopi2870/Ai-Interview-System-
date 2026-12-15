from app.services.tts_service import TextToSpeechService


def test_tts_ssml_and_metadata():
    tts = TextToSpeechService()
    meta = tts.synthesize_metadata("Tell me about distributed caching & Redis.")
    assert "<speak>" in meta["ssml"]
    assert "&amp;" in meta["ssml"]
    assert meta["estimated_duration_seconds"] >= 1.0
