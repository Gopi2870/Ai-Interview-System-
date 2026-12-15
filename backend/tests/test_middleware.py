from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.core.middleware import RequestContextMiddleware


def test_request_context_middleware_headers():
    app = FastAPI()
    app.add_middleware(RequestContextMiddleware)

    @app.get("/ping")
    def ping():
        return {"ok": True}

    client = TestClient(app)
    res = client.get("/ping")
    assert res.status_code == 200
    assert "X-Request-ID" in res.headers
    assert "X-Process-Time-Ms" in res.headers

    custom = client.get("/ping", headers={"X-Request-ID": "req-123"})
    assert custom.headers["X-Request-ID"] == "req-123"
