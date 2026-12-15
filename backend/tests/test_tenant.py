from app.core.tenant import get_tenant_id, set_tenant_id


def test_tenant_context():
    set_tenant_id("org-acme")
    assert get_tenant_id() == "org-acme"
    set_tenant_id(None)
    assert get_tenant_id() is None
