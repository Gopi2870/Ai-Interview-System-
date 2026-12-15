from app.core.cache import TTLCache


def test_ttl_cache_set_get_and_expiry():
    cache = TTLCache(default_ttl_seconds=10.0)
    cache.set("k1", {"score": 95}, now=100.0)
    assert cache.get("k1", now=105.0) == {"score": 95}
    assert cache.get("k1", now=111.0) is None
