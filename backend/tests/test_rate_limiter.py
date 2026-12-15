from app.core.rate_limiter import SlidingWindowRateLimiter


def test_rate_limiter_allows_then_blocks():
    limiter = SlidingWindowRateLimiter(max_requests=2, window_seconds=10)
    assert limiter.is_allowed("user1", now=100.0) is True
    assert limiter.is_allowed("user1", now=101.0) is True
    assert limiter.is_allowed("user1", now=102.0) is False
    assert limiter.remaining("user1", now=102.0) == 0


def test_rate_limiter_window_resets():
    limiter = SlidingWindowRateLimiter(max_requests=1, window_seconds=5)
    assert limiter.is_allowed("ip1", now=10.0) is True
    assert limiter.is_allowed("ip1", now=12.0) is False
    assert limiter.is_allowed("ip1", now=16.0) is True
