import time
from typing import Any, Dict, Optional, Tuple


class TTLCache:
    """Simple in-memory key-value cache with per-entry TTL expiration."""

    def __init__(self, default_ttl_seconds: float = 60.0):
        self.default_ttl_seconds = default_ttl_seconds
        self._store: Dict[str, Tuple[Any, float]] = {}

    def set(self, key: str, value: Any, ttl_seconds: Optional[float] = None, now: Optional[float] = None) -> None:
        current = now if now is not None else time.monotonic()
        ttl = ttl_seconds if ttl_seconds is not None else self.default_ttl_seconds
        self._store[key] = (value, current + ttl)

    def get(self, key: str, now: Optional[float] = None) -> Optional[Any]:
        item = self._store.get(key)
        if not item:
            return None
        value, expires_at = item
        current = now if now is not None else time.monotonic()
        if current >= expires_at:
            self._store.pop(key, None)
            return None
        return value
