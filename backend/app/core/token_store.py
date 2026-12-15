import secrets
from datetime import datetime, timedelta, timezone
from typing import Dict, Optional


class RefreshTokenStore:
    """Manage refresh token issuance, rotation, and revocation."""

    def __init__(self, ttl_days: int = 7):
        self.ttl_days = ttl_days
        self._tokens: Dict[str, dict] = {}

    def issue(self, user_id: str) -> str:
        token = secrets.token_urlsafe(32)
        self._tokens[token] = {
            "user_id": user_id,
            "expires_at": datetime.now(timezone.utc) + timedelta(days=self.ttl_days),
            "revoked": False,
        }
        return token

    def verify(self, token: str) -> Optional[str]:
        record = self._tokens.get(token)
        if not record or record["revoked"]:
            return None
        if datetime.now(timezone.utc) > record["expires_at"]:
            return None
        return record["user_id"]

    def rotate(self, old_token: str) -> Optional[str]:
        user_id = self.verify(old_token)
        if not user_id:
            return None
        self.revoke(old_token)
        return self.issue(user_id)

    def revoke(self, token: str) -> bool:
        if token in self._tokens:
            self._tokens[token]["revoked"] = True
            return True
        return False
