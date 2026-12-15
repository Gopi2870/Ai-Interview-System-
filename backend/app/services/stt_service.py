from typing import Callable, Optional


class SpeechToTextService:
    """Provider-agnostic STT adapter with deterministic mock fallback."""

    def __init__(self, transcriber: Optional[Callable[[bytes, str], str]] = None):
        self._transcriber = transcriber

    def transcribe(self, audio_bytes: bytes, language: str = "en") -> dict:
        if not audio_bytes:
            raise ValueError("Audio payload cannot be empty.")
        if self._transcriber:
            text = self._transcriber(audio_bytes, language)
            return {"provider": "configured", "language": language, "transcript": text}
        return {
            "provider": "mock",
            "language": language,
            "transcript": f"[MOCK TRANSCRIPT {len(audio_bytes)} bytes]",
        }
