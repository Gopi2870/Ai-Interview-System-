from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, Field

from app.services.code_quality import analyze_code_quality
from app.services.coding_bank import CHALLENGES, get_challenge
from app.services.complexity_analyzer import estimate_time_complexity
from app.services.test_runner import run_test_cases

router = APIRouter(prefix="/coding", tags=["Coding Lab"])


class CodeEvalRequest(BaseModel):
    challenge_id: str
    code: str = Field(..., min_length=1)


CHALLENGE_CASES = {
    "two-sum": [(([2, 7, 11, 15], 9), [0, 1]), (([3, 2, 4], 6), [1, 2])],
}


@router.get("/challenges")
def list_challenges():
    return [{"id": c.id, "title": c.title, "difficulty": c.difficulty, "starter_code": c.starter_code} for c in CHALLENGES]


@router.post("/evaluate")
def evaluate_submission(payload: CodeEvalRequest):
    challenge = get_challenge(payload.challenge_id)
    if not challenge:
        raise HTTPException(status_code=404, detail="Challenge not found")
    cases = CHALLENGE_CASES.get(challenge.id, [])
    test_result = run_test_cases(payload.code, challenge.function_name, cases)
    complexity = estimate_time_complexity(payload.code)
    quality = analyze_code_quality(payload.code)
    return {
        "challenge_id": challenge.id,
        "tests": test_result,
        "estimated_complexity": complexity,
        "quality": quality,
    }
