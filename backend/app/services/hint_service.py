from typing import List


class ProgressiveHintService:
    """Deliver progressive 3-tier hints without spoiling the full solution immediately."""

    def get_hint(self, hints: List[str], tier: int) -> str:
        if not hints:
            return "Consider breaking the problem into smaller sub-problems and identifying constraints."
        index = max(0, min(tier - 1, len(hints) - 1))
        return hints[index]
