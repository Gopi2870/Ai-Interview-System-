import pytest
from app.services.stt_service import SpeechToTextService


def test_stt_mock_and_custom_provider():
    stt = SpeechToTextService()
    res = stt.transcribe(b"RIFF....", language="en")
    assert res["provider"] == "mock"
    assert "MOCK TRANSCRIPT" in res["transcript"]

    custom = SpeechToTextService(transcriber=lambda data, lang: f"hello ({lang})")
    assert custom.transcribe(b"abc", language="es")["transcript"] == "hello (es)"


def test_stt_empty_payload_raises():
    stt = SpeechToTextService()
    with pytest.raises(ValueError):
        stt.transcribe(b"")
