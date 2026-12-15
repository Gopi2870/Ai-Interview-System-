from app.core.circuit_breaker import CircuitBreaker


def test_circuit_breaker_opens_and_recovers():
    cb = CircuitBreaker(failure_threshold=2, recovery_seconds=10.0)
    assert cb.allow_request(now=1.0) is True
    cb.record_failure(now=2.0)
    cb.record_failure(now=3.0)
    assert cb.allow_request(now=5.0) is False
    assert cb.allow_request(now=14.0) is True
