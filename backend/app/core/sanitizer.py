import html
import re

INJECTION_PATTERNS = [
    re.compile(r"ignore\s+(all\s+)?previous\s+instructions", re.IGNORECASE),
    re.compile(r"system\s*:\s*you\s+are", re.IGNORECASE),
    re.compile(r"reveal\s+(your\s+)?system\s+prompt", re.IGNORECASE),
]


def sanitize_text(text: str, max_length: int = 4000) -> str:
    """Escape HTML control characters, strip null bytes, and bound length."""
    cleaned = text.replace("\x00", "").strip()
    if len(cleaned) > max_length:
        cleaned = cleaned[:max_length]
    return html.escape(cleaned, quote=True)


def detect_prompt_injection(text: str) -> bool:
    """Return True if text matches known prompt-injection heuristics."""
    return any(pattern.search(text) for pattern in INJECTION_PATTERNS)
