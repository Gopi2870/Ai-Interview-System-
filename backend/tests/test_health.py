from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes.health import router


def test_health_probes():
    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    live = client.get("/health/live")
    assert live.status_code == 200
    assert live.json()["status"] == "alive"

    ready = client.get("/health/ready")
    assert ready.status_code == 200
    assert ready.json()["status"] == "ready"
