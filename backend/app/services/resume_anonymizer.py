import re


def anonymize_resume(text: str) -> str:
    """Redact emails, phone numbers, and LinkedIn/GitHub profile URLs for blind screening."""
    redacted = re.sub(r"[\w.+-]+@[\w-]+\.[\w.-]+", "[EMAIL_REDACTED]", text)
    redacted = re.sub(r"(\+?\d{1,3}[\s-]?)?(\(?\d{3}\)?[\s-]?)\d{3}[\s-]?\d{4}", "[PHONE_REDACTED]", redacted)
    redacted = re.sub(r"https?://(?:www\.)?(?:linkedin\.com|github\.com)/\S+", "[URL_REDACTED]", redacted)
    return redacted
