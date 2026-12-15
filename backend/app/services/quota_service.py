from collections import defaultdict
from typing import Dict


class UsageQuotaTracker:
    """Track monthly interview and token usage against plan limits."""

    def __init__(self):
        self._usage: Dict[str, int] = defaultdict(int)

    def consume(self, tenant_id: str, units: int, limit: int) -> bool:
        if self._usage[tenant_id] + units > limit:
            return False
        self._usage[tenant_id] += units
        return True

    def remaining(self, tenant_id: str, limit: int) -> int:
        return max(0, limit - self._usage[tenant_id])
