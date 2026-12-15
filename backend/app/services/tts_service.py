import html


class TextToSpeechService:
    """Build SSML-ready speech payloads for interview prompts."""

    def build_ssml(self, text: str, rate: str = "medium") -> str:
        escaped = html.escape(text.strip())
        return f'<speak><prosody rate="{rate}">{escaped}</prosody></speak>'

    def synthesize_metadata(self, text: str, voice: str = "en-US-Neural") -> dict:
        ssml = self.build_ssml(text)
        estimated_seconds = round(max(1.0, len(text.split()) / 2.4), 1)
        return {
            "voice": voice,
            "ssml": ssml,
            "estimated_duration_seconds": estimated_seconds,
        }
