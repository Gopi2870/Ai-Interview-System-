from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.core.security_headers import SecurityHeadersMiddleware


def test_security_headers_attached():
    app = FastAPI()
    app.add_middleware(SecurityHeadersMiddleware)

    @app.get("/check")
    def check():
        return {"ok": True}

    client = TestClient(app)
    res = client.get("/check")
    assert res.status_code == 200
    assert res.headers["X-Content-Type-Options"] == "nosniff"
    assert res.headers["X-Frame-Options"] == "DENY"
    assert res.headers["Referrer-Policy"] == "strict-origin-when-cross-origin"
