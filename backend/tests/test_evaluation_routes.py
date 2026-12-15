from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes.evaluation import router


def test_evaluation_routes():
    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    r_star = client.post("/evaluation/star", json={"answer": "During an outage, I designed a fix that reduced latency by 40%."})
    assert r_star.status_code == 200
    assert r_star.json()["star_score"] >= 50.0

    r_card = client.post(
        "/evaluation/scorecard",
        json={"scores": {"technical": 90.0, "problem_solving": 85.0, "communication": 88.0, "behavioral": 82.0}},
    )
    assert r_card.status_code == 200
    assert r_card.json()["decision"] in {"Strong Hire", "Hire"}
