from enum import Enum
from typing import List


class DifficultyLevel(str, Enum):
    EASY = "easy"
    MEDIUM = "medium"
    HARD = "hard"
    EXPERT = "expert"


ORDER = [DifficultyLevel.EASY, DifficultyLevel.MEDIUM, DifficultyLevel.HARD, DifficultyLevel.EXPERT]


class AdaptiveDifficultyEngine:
    """Adjust interview question difficulty based on candidate score trajectory."""

    def next_difficulty(self, current: DifficultyLevel, recent_scores: List[float]) -> DifficultyLevel:
        if not recent_scores:
            return current
        avg = sum(recent_scores[-2:]) / len(recent_scores[-2:])
        idx = ORDER.index(current)
        if avg >= 85.0 and idx < len(ORDER) - 1:
            return ORDER[idx + 1]
        if avg < 50.0 and idx > 0:
            return ORDER[idx - 1]
        return current
