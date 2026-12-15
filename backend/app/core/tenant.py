from contextvars import ContextVar
from typing import Optional

_current_tenant: ContextVar[Optional[str]] = ContextVar("current_tenant", default=None)


def set_tenant_id(tenant_id: Optional[str]) -> None:
    _current_tenant.set(tenant_id)


def get_tenant_id() -> Optional[str]:
    return _current_tenant.get()
