import time
from typing import Dict


class LoginLockoutTracker:
    """Track failed login attempts and temporarily lock accounts."""

    def __init__(self, max_attempts: int = 5, lockout_seconds: int = 300):
        self.max_attempts = max_attempts
        self.lockout_seconds = lockout_seconds
        self._failures: Dict[str, int] = {}
        self._locked_until: Dict[str, float] = {}

    def is_locked(self, identifier: str, now: float | None = None) -> bool:
        current = now if now is not None else time.monotonic()
        until = self._locked_until.get(identifier)
        if until is None:
            return False
        if current >= until:
            self._locked_until.pop(identifier, None)
            self._failures.pop(identifier, None)
            return False
        return True

    def record_failure(self, identifier: str, now: float | None = None) -> bool:
        current = now if now is not None else time.monotonic()
        count = self._failures.get(identifier, 0) + 1
        self._failures[identifier] = count
        if count >= self.max_attempts:
            self._locked_until[identifier] = current + self.lockout_seconds
            return True
        return False

    def reset(self, identifier: str) -> None:
        self._failures.pop(identifier, None)
        self._locked_until.pop(identifier, None)
