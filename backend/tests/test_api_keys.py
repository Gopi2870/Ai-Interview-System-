from app.core.api_keys import APIKeyManager


def test_api_key_lifecycle():
    mgr = APIKeyManager()
    key = mgr.create_key("org-1", scopes=["interview:read", "report:read"])
    assert key.startswith("aic_")
    assert mgr.verify_key(key, required_scope="interview:read") == "org-1"
    assert mgr.verify_key(key, required_scope="admin:write") is None
    assert mgr.revoke_key(key) is True
    assert mgr.verify_key(key) is None
