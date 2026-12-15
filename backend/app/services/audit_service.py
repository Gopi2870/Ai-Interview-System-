from dataclasses import dataclass, field
from datetime import datetime, timezone
from typing import Dict, List, Optional


@dataclass
class AuditEvent:
    action: str
    actor_id: Optional[str]
    ip_address: str = "unknown"
    metadata: Dict[str, str] = field(default_factory=dict)
    timestamp: str = field(default_factory=lambda: datetime.now(timezone.utc).isoformat())


class AuditTrailService:
    """Collect and query security-sensitive audit events."""

    def __init__(self):
        self._events: List[AuditEvent] = []

    def record(self, action: str, actor_id: Optional[str], ip_address: str = "unknown", **metadata: str) -> AuditEvent:
        event = AuditEvent(action=action, actor_id=actor_id, ip_address=ip_address, metadata=metadata)
        self._events.append(event)
        return event

    def list_by_actor(self, actor_id: str) -> List[AuditEvent]:
        return [e for e in self._events if e.actor_id == actor_id]

    def recent(self, limit: int = 50) -> List[AuditEvent]:
        return list(reversed(self._events[-limit:]))
