import time


class CircuitBreaker:
    """Protect external LLM/STT calls from cascading failures."""

    def __init__(self, failure_threshold: int = 3, recovery_seconds: float = 30.0):
        self.failure_threshold = failure_threshold
        self.recovery_seconds = recovery_seconds
        self.failures = 0
        self.opened_at: float | None = None

    def allow_request(self, now: float | None = None) -> bool:
        if self.opened_at is None:
            return True
        current = now if now is not None else time.monotonic()
        if current - self.opened_at >= self.recovery_seconds:
            self.opened_at = None
            self.failures = 0
            return True
        return False

    def record_failure(self, now: float | None = None) -> None:
        self.failures += 1
        if self.failures >= self.failure_threshold:
            self.opened_at = now if now is not None else time.monotonic()

    def record_success(self) -> None:
        self.failures = 0
        self.opened_at = None
