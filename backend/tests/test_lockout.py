from app.core.lockout import LoginLockoutTracker


def test_login_lockout_and_expiry():
    tracker = LoginLockoutTracker(max_attempts=3, lockout_seconds=60)
    assert tracker.record_failure("user@example.com", now=10.0) is False
    assert tracker.record_failure("user@example.com", now=11.0) is False
    assert tracker.record_failure("user@example.com", now=12.0) is True
    assert tracker.is_locked("user@example.com", now=50.0) is True
    assert tracker.is_locked("user@example.com", now=73.0) is False


def test_login_lockout_reset():
    tracker = LoginLockoutTracker(max_attempts=2, lockout_seconds=60)
    tracker.record_failure("a@b.com", now=1.0)
    tracker.record_failure("a@b.com", now=2.0)
    assert tracker.is_locked("a@b.com", now=3.0) is True
    tracker.reset("a@b.com")
    assert tracker.is_locked("a@b.com", now=3.0) is False
