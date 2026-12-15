from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.transcript_cleaner import clean_transcript
from app.services.tts_service import TextToSpeechService
from app.services.vocal_confidence import score_vocal_confidence

router = APIRouter(prefix="/voice", tags=["Voice"])


class TranscriptAnalyzeRequest(BaseModel):
    transcript: str = Field(..., min_length=1)
    duration_seconds: float = Field(..., gt=0)
    pause_seconds: float = Field(default=0.0, ge=0.0)


class TTSPreviewRequest(BaseModel):
    text: str = Field(..., min_length=1)
    voice: str = "en-US-Neural"


@router.post("/analyze-transcript")
def analyze_transcript(payload: TranscriptAnalyzeRequest):
    cleaned = clean_transcript(payload.transcript)
    metrics = score_vocal_confidence(cleaned, payload.duration_seconds, payload.pause_seconds)
    return {"cleaned_transcript": cleaned, "metrics": metrics}


@router.post("/tts-preview")
def tts_preview(payload: TTSPreviewRequest):
    tts = TextToSpeechService()
    return tts.synthesize_metadata(payload.text, voice=payload.voice)
