import os
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker

from app.main import app
from app.core.database import Base, get_db

# Configure test database
TEST_DATABASE_URL = "sqlite:///./test.db"
engine = create_engine(TEST_DATABASE_URL, connect_args={"check_same_thread": False})
TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

# Override get_db dependency
def override_get_db():
    try:
        db = TestingSessionLocal()
        yield db
    finally:
        db.close()

app.dependency_overrides[get_db] = override_get_db

@pytest.fixture(scope="module", autouse=True)
def setup_db():
    # Setup tables
    Base.metadata.create_all(bind=engine)
    yield
    # Teardown tables
    Base.metadata.drop_all(bind=engine)
    engine.dispose()
    if os.path.exists("./test.db"):
        os.remove("./test.db")

client = TestClient(app)

def test_health_check():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["status"] == "healthy"

def test_auth_flow():
    # 1. Register User
    reg_data = {
        "username": "test_developer",
        "email": "test_dev@example.com",
        "password": "securepassword123"
    }
    response = client.post("/api/auth/register", json=reg_data)
    assert response.status_code == 200
    json_res = response.json()
    assert json_res["username"] == "test_developer"
    assert "access_token" in json_res
    
    # 2. Login User
    login_data = {
        "email": "test_dev@example.com",
        "password": "securepassword123"
    }
    response = client.post("/api/auth/login", json=login_data)
    assert response.status_code == 200
    assert "access_token" in response.json()

def test_mock_interview_flow():
    # Create user and get token
    reg_data = {
        "username": "candidate_jane",
        "email": "jane@example.com",
        "password": "password123"
    }
    response = client.post("/api/auth/register", json=reg_data)
    token = response.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}

    # Start Interview
    start_data = {
        "job_role": "Python Engineer",
        "difficulty": "Intermediate",
        "mode": "text"
      }
    response = client.post("/api/interview/start", json=start_data, headers=headers)
    assert response.status_code == 200
    session_res = response.json()
    assert "session_id" in session_res
    assert len(session_res["questions"]) > 0

    session_id = session_res["session_id"]
    question_id = session_res["questions"][0]["id"]

    # Submit Answer
    ans_data = {
        "question_id": question_id,
        "answer_text": "Connection pooling caches database connections to avoid TCP connection handshake delays.",
        "duration_seconds": 15
    }
    response = client.post("/api/interview/submit-answer", json=ans_data, headers=headers)
    assert response.status_code == 200
    assert "evaluation_technical" in response.json()

    # End Interview
    response = client.post(f"/api/interview/session/{session_id}/end", headers=headers)
    assert response.status_code == 200
    assert "overall_score" in response.json()
