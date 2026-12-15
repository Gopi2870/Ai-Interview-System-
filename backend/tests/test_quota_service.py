from app.services.quota_service import UsageQuotaTracker


def test_usage_quota_tracker():
    tracker = UsageQuotaTracker()
    assert tracker.consume("org-1", 3, limit=5) is True
    assert tracker.remaining("org-1", limit=5) == 2
    assert tracker.consume("org-1", 3, limit=5) is False
