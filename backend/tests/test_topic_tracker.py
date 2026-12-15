from app.services.topic_tracker import TopicCoverageTracker


def test_topic_coverage_tracker():
    tracker = TopicCoverageTracker(["algorithms", "system_design", "behavioral"])
    assert tracker.next_topic() == "algorithms"
    assert tracker.coverage_ratio() == 0.0

    tracker.mark_covered("algorithms")
    assert tracker.next_topic() == "system_design"
    assert tracker.coverage_ratio() == 0.33

    tracker.mark_covered("system_design")
    tracker.mark_covered("behavioral")
    assert tracker.next_topic() is None
    assert tracker.coverage_ratio() == 1.0
