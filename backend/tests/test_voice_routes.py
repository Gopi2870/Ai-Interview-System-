from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes.voice import router


def test_voice_routes():
    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    r1 = client.post(
        "/voice/analyze-transcript",
        json={"transcript": "  we built a scalable microservice  ", "duration_seconds": 3.0},
    )
    assert r1.status_code == 200
    assert r1.json()["cleaned_transcript"] == "We built a scalable microservice."
    assert "confidence_score" in r1.json()["metrics"]

    r2 = client.post("/voice/tts-preview", json={"text": "Tell me about Redis."})
    assert r2.status_code == 200
    assert "<speak>" in r2.json()["ssml"]
