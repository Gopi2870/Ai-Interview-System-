from dataclasses import dataclass
from typing import List, Optional


@dataclass(frozen=True)
class QuestionItem:
    id: str
    role: str
    topic: str
    difficulty: str
    prompt: str


QUESTION_BANK: List[QuestionItem] = [
    QuestionItem("q1", "backend", "databases", "medium", "Explain database indexing trade-offs and B-Tree vs LSM-Tree."),
    QuestionItem("q2", "backend", "distributed_systems", "hard", "Design a distributed rate limiter across multiple API nodes."),
    QuestionItem("q3", "frontend", "react", "medium", "How does React reconciliation work and when do keys matter?"),
    QuestionItem("q4", "fullstack", "security", "medium", "Compare session cookies vs JWT tokens for XSS and CSRF risk."),
    QuestionItem("q5", "behavioral", "leadership", "easy", "Describe a time you resolved a technical disagreement on your team."),
]


def query_questions(
    role: Optional[str] = None,
    topic: Optional[str] = None,
    difficulty: Optional[str] = None,
) -> List[QuestionItem]:
    results = QUESTION_BANK
    if role:
        results = [q for q in results if q.role == role]
    if topic:
        results = [q for q in results if q.topic == topic]
    if difficulty:
        results = [q for q in results if q.difficulty == difficulty]
    return results
