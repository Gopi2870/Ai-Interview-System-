from app.services.hint_service import ProgressiveHintService


def test_progressive_hints():
    svc = ProgressiveHintService()
    hints = ["Use a hash map", "Store value -> index", "Single pass O(n)"]
    assert svc.get_hint(hints, 1) == "Use a hash map"
    assert svc.get_hint(hints, 2) == "Store value -> index"
    assert svc.get_hint(hints, 5) == "Single pass O(n)"
    assert "smaller sub-problems" in svc.get_hint([], 1)
