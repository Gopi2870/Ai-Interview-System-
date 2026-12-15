from collections import defaultdict
from typing import Dict


class MetricsRegistry:
    """Lightweight counter and latency accumulator for observability."""

    def __init__(self):
        self._counters: Dict[str, int] = defaultdict(int)
        self._latency_sum: Dict[str, float] = defaultdict(float)

    def inc(self, name: str, value: int = 1) -> None:
        self._counters[name] += value

    def observe_latency(self, name: str, ms: float) -> None:
        self._counters[f"{name}_count"] += 1
        self._latency_sum[name] += ms

    def snapshot(self) -> Dict[str, float | int]:
        out: Dict[str, float | int] = dict(self._counters)
        for name, total in self._latency_sum.items():
            count = self._counters.get(f"{name}_count", 1)
            out[f"{name}_avg_ms"] = round(total / count, 2)
        return out
