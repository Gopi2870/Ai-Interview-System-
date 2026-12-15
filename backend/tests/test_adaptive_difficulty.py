from app.services.adaptive_difficulty import AdaptiveDifficultyEngine, DifficultyLevel


def test_adaptive_difficulty_scales_up_and_down():
    engine = AdaptiveDifficultyEngine()
    assert engine.next_difficulty(DifficultyLevel.EASY, [90.0, 88.0]) == DifficultyLevel.MEDIUM
    assert engine.next_difficulty(DifficultyLevel.HARD, [40.0, 45.0]) == DifficultyLevel.MEDIUM
    assert engine.next_difficulty(DifficultyLevel.MEDIUM, [70.0]) == DifficultyLevel.MEDIUM
    assert engine.next_difficulty(DifficultyLevel.EXPERT, [95.0]) == DifficultyLevel.EXPERT
