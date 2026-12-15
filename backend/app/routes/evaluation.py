from typing import Dict
from fastapi import APIRouter
from pydantic import BaseModel, Field

from app.services.feedback_generator import generate_dimension_feedback
from app.services.hiring_decision import recommend_hiring_decision
from app.services.star_evaluator import evaluate_star_response
from app.services.weighted_scorer import compute_weighted_score

router = APIRouter(prefix="/evaluation", tags=["Evaluation"])


class StarRequest(BaseModel):
    answer: str = Field(..., min_length=1)


class ScorecardRequest(BaseModel):
    scores: Dict[str, float]


@router.post("/star")
def evaluate_star(payload: StarRequest):
    return evaluate_star_response(payload.answer)


@router.post("/scorecard")
def build_scorecard(payload: ScorecardRequest):
    overall = compute_weighted_score(payload.scores)
    min_dim = min(payload.scores.values()) if payload.scores else 0.0
    decision = recommend_hiring_decision(overall, min_dim)
    feedback = generate_dimension_feedback(payload.scores)
    return {"overall_score": overall, "decision": decision, "feedback": feedback}
