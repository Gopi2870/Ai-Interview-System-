from fastapi import FastAPI
from fastapi.testclient import TestClient
from app.core.exceptions import AppException, NotFoundException, UnauthorizedException, register_exception_handlers


def test_app_exception_handler():
    app = FastAPI()
    register_exception_handlers(app)

    @app.get("/not-found")
    def trigger_not_found():
        raise NotFoundException("Interview not found")

    @app.get("/unauth")
    def trigger_unauth():
        raise UnauthorizedException("Invalid token")

    client = TestClient(app)
    r1 = client.get("/not-found")
    assert r1.status_code == 404
    assert r1.json() == {"error": "NOT_FOUND", "detail": "Interview not found"}

    r2 = client.get("/unauth")
    assert r2.status_code == 401
    assert r2.json() == {"error": "UNAUTHORIZED", "detail": "Invalid token"}
