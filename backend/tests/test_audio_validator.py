from app.services.audio_validator import validate_audio_upload


def test_validate_audio_upload():
    assert validate_audio_upload("audio/webm", 1024)[0] is True
    assert validate_audio_upload("application/exe", 1024)[0] is False
    assert validate_audio_upload("audio/wav", 0)[0] is False
    assert validate_audio_upload("audio/wav", 30 * 1024 * 1024, max_mb=25)[0] is False
