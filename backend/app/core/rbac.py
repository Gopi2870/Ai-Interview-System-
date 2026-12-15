from enum import Enum
from typing import Dict, Set


class Role(str, Enum):
    CANDIDATE = "candidate"
    INTERVIEWER = "interviewer"
    ADMIN = "admin"


ROLE_PERMISSIONS: Dict[Role, Set[str]] = {
    Role.CANDIDATE: {"interview:create", "interview:read_own", "resume:upload", "report:read_own"},
    Role.INTERVIEWER: {"interview:create", "interview:read_all", "report:read_all", "rubric:edit"},
    Role.ADMIN: {"*"},
}


def has_permission(role: Role, permission: str) -> bool:
    perms = ROLE_PERMISSIONS.get(role, set())
    return "*" in perms or permission in perms
