from app.services.audit_service import AuditTrailService


def test_audit_trail_record_and_query():
    svc = AuditTrailService()
    svc.record("LOGIN_SUCCESS", actor_id="u1", ip_address="127.0.0.1")
    svc.record("PASSWORD_CHANGE", actor_id="u1", ip_address="127.0.0.1")
    svc.record("LOGIN_FAILED", actor_id="u2", reason="bad_password")

    u1_events = svc.list_by_actor("u1")
    assert len(u1_events) == 2
    assert svc.recent(limit=1)[0].action == "LOGIN_FAILED"
