import hashlib
import hmac
import secrets
from typing import Dict, List, Optional


class APIKeyManager:
    """Create, hash, verify, and revoke scoped API keys."""

    def __init__(self):
        self._keys: Dict[str, dict] = {}

    @staticmethod
    def _hash_key(raw_key: str) -> str:
        return hashlib.sha256(raw_key.encode("utf-8")).hexdigest()

    def create_key(self, owner_id: str, scopes: List[str]) -> str:
        raw_key = f"aic_{secrets.token_urlsafe(24)}"
        key_hash = self._hash_key(raw_key)
        self._keys[key_hash] = {"owner_id": owner_id, "scopes": set(scopes), "active": True}
        return raw_key

    def verify_key(self, raw_key: str, required_scope: Optional[str] = None) -> Optional[str]:
        key_hash = self._hash_key(raw_key)
        for stored_hash, meta in self._keys.items():
            if hmac.compare_digest(stored_hash, key_hash) and meta["active"]:
                if required_scope and required_scope not in meta["scopes"]:
                    return None
                return meta["owner_id"]
        return None

    def revoke_key(self, raw_key: str) -> bool:
        key_hash = self._hash_key(raw_key)
        if key_hash in self._keys:
            self._keys[key_hash]["active"] = False
            return True
        return False
