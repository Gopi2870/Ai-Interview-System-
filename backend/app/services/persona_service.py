from dataclasses import dataclass
from typing import Dict, List


@dataclass(frozen=True)
class InterviewerPersona:
    key: str
    name: str
    tone: str
    system_prompt: str
    strictness: int


PERSONAS: Dict[str, InterviewerPersona] = {
    "mentor": InterviewerPersona(
        key="mentor",
        name="Friendly Mentor",
        tone="supportive",
        system_prompt="You are a supportive senior engineer guiding the candidate with constructive hints.",
        strictness=2,
    ),
    "faang": InterviewerPersona(
        key="faang",
        name="Strict FAANG Principal",
        tone="rigorous",
        system_prompt="You are a principal engineer focusing on scalability, complexity, and edge cases.",
        strictness=5,
    ),
    "startup_cto": InterviewerPersona(
        key="startup_cto",
        name="Startup CTO",
        tone="pragmatic",
        system_prompt="You focus on shipping speed, product trade-offs, and ownership.",
        strictness=3,
    ),
    "hr": InterviewerPersona(
        key="hr",
        name="Behavioral HR Partner",
        tone="empathetic",
        system_prompt="You evaluate leadership, conflict resolution, and STAR-method clarity.",
        strictness=3,
    ),
}


def get_persona(key: str) -> InterviewerPersona:
    return PERSONAS.get(key, PERSONAS["mentor"])


def list_personas() -> List[InterviewerPersona]:
    return list(PERSONAS.values())
