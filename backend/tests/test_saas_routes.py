from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.routes.saas import router


def test_saas_routes():
    app = FastAPI()
    app.include_router(router)
    client = TestClient(app)

    r_plans = client.get("/saas/plans")
    assert r_plans.status_code == 200
    assert "pro" in r_plans.json()

    r_locales = client.get("/saas/locales")
    assert r_locales.status_code == 200
    assert "en" in r_locales.json()
