from typing import Optional


class FollowupQuestionGenerator:
    """Detect shallow answers and build targeted probing follow-up questions."""

    def needs_followup(self, answer: str, min_words: int = 18) -> bool:
        words = [w for w in answer.strip().split() if w]
        return len(words) < min_words

    def generate_followup(self, question: str, answer: str, topic: str = "architecture") -> Optional[str]:
        if not answer.strip():
            return f"Could you walk me through your initial thought process for {topic}?"
        if self.needs_followup(answer):
            return (
                f"You briefly mentioned '{answer.strip()[:60]}'. "
                f"Can you elaborate on the trade-offs, edge cases, and concrete metrics in {topic}?"
            )
        return None
