import hashlib
import hmac
import json
from typing import Dict


def sign_webhook_payload(payload: Dict[str, object], secret: str) -> str:
    """Compute HMAC-SHA256 hex signature for outbound webhook verification."""
    body = json.dumps(payload, separators=(",", ":"), sort_keys=True).encode("utf-8")
    return hmac.new(secret.encode("utf-8"), body, hashlib.sha256).hexdigest()


def verify_webhook_signature(payload: Dict[str, object], secret: str, signature: str) -> bool:
    expected = sign_webhook_payload(payload, secret)
    return hmac.compare_digest(expected, signature)
