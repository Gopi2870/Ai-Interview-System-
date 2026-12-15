from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes.coding import router


def test_coding_routes():
    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    r_list = client.get("/coding/challenges")
    assert r_list.status_code == 200
    assert len(r_list.json()) >= 3

    code = "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n"
    r_eval = client.post("/coding/evaluate", json={"challenge_id": "two-sum", "code": code})
    assert r_eval.status_code == 200
    assert r_eval.json()["tests"]["pass_rate"] == 100.0
    assert r_eval.json()["estimated_complexity"] == "O(n)"
