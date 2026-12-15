from app.core.token_store import RefreshTokenStore


def test_refresh_token_issue_verify_rotate():
    store = RefreshTokenStore(ttl_days=7)
    t1 = store.issue("user-42")
    assert store.verify(t1) == "user-42"

    t2 = store.rotate(t1)
    assert t2 is not None and t2 != t1
    assert store.verify(t1) is None
    assert store.verify(t2) == "user-42"


def test_refresh_token_revoke():
    store = RefreshTokenStore()
    t = store.issue("user-99")
    assert store.revoke(t) is True
    assert store.verify(t) is None
