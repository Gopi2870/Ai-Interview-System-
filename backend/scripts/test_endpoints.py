import requests
import time
import os
from uuid import uuid4

BASE_URL = "http://127.0.0.1:8000/api"

def print_result(name, res):
    if res.status_code in [200, 201]:
        print(f"PASS {name}: {res.status_code}")
    else:
        print(f"FAIL {name}: {res.status_code} - {res.text}")

def test_all():
    print("Testing endpoints...")
    # 1. Register
    username = f"testuser_{uuid4().hex[:8]}"
    email = f"{username}@example.com"
    password = "password123"
    
    res = requests.post(f"{BASE_URL}/auth/register", json={
        "username": username,
        "email": email,
        "password": password
    })
    print_result("Register", res)
    
    # 2. Login
    res = requests.post(f"{BASE_URL}/auth/login", json={
        "email": email,
        "password": password
    })
    print_result("Login", res)
    if res.status_code != 200:
        return
    token = res.json().get("access_token")
    headers = {"Authorization": f"Bearer {token}"}
    
    # 3. Create dummy file and upload
    dummy_file = "dummy_resume.pdf"
    with open(dummy_file, "wb") as f:
        f.write(b"%PDF-1.4\nTest PDF content")
        
    with open(dummy_file, "rb") as f:
        res = requests.post(
            f"{BASE_URL}/resume/upload", 
            headers=headers,
            files={"file": (dummy_file, f, "application/pdf")}
        )
    print_result("Resume Upload", res)
    os.remove(dummy_file)
    
    # 4. Get Profile
    res = requests.get(f"{BASE_URL}/resume/profile", headers=headers)
    print_result("Get Profile", res)
    
    # 5. Start Interview
    res = requests.post(f"{BASE_URL}/interview/start", headers=headers, json={
        "job_role": "Software Engineer",
        "difficulty": "Intermediate",
        "mode": "Technical"
    })
    print_result("Start Interview", res)
    if res.status_code != 200:
        return
    session_id = res.json().get("session_id")
    questions = res.json().get("questions", [])
    
    # 6. Submit Answer
    if questions:
        q_id = questions[0].get("id")
        res = requests.post(f"{BASE_URL}/interview/submit-answer", headers=headers, json={
            "session_id": session_id,
            "question_id": q_id,
            "answer_text": "I used React and FastAPI to build scalable applications."
        })
        print_result("Submit Answer", res)
        
    # 7. End Interview
    res = requests.post(f"{BASE_URL}/interview/session/{session_id}/end", headers=headers)
    print_result("End Interview", res)
    
    # 8. Report Session
    res = requests.get(f"{BASE_URL}/report/session/{session_id}", headers=headers)
    print_result("Get Report", res)
    
    # 9. Dashboard
    res = requests.get(f"{BASE_URL}/report/dashboard", headers=headers)
    print_result("Dashboard", res)

if __name__ == "__main__":
    try:
        test_all()
    except Exception as e:
        print(f"Error connecting: {e}")
