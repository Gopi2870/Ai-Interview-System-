from app.core.rbac import Role, has_permission


def test_candidate_permissions():
    assert has_permission(Role.CANDIDATE, "interview:create") is True
    assert has_permission(Role.CANDIDATE, "interview:read_all") is False


def test_admin_wildcard_permissions():
    assert has_permission(Role.ADMIN, "anything:delete") is True


def test_interviewer_permissions():
    assert has_permission(Role.INTERVIEWER, "rubric:edit") is True
    assert has_permission(Role.INTERVIEWER, "system:shutdown") is False
