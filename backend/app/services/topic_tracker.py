from typing import List, Set


class TopicCoverageTracker:
    """Track covered interview topics and recommend the next uncovered topic."""

    def __init__(self, target_topics: List[str]):
        self.target_topics = list(dict.fromkeys(target_topics))
        self.covered: Set[str] = set()

    def mark_covered(self, topic: str) -> None:
        self.covered.add(topic)

    def next_topic(self) -> str | None:
        for topic in self.target_topics:
            if topic not in self.covered:
                return topic
        return None

    def coverage_ratio(self) -> float:
        if not self.target_topics:
            return 1.0
        covered_targets = sum(1 for t in self.target_topics if t in self.covered)
        return round(covered_targets / len(self.target_topics), 2)
