import re
from typing import List, Tuple


COMMON_PASSWORDS = {"password", "12345678", "qwerty123", "admin123", "letmein1"}


def validate_password_strength(password: str, min_length: int = 8) -> Tuple[bool, List[str]]:
    """Validate password complexity and return (is_valid, list_of_errors)."""
    errors: List[str] = []
    if len(password) < min_length:
        errors.append(f"Password must be at least {min_length} characters long.")
    if not re.search(r"[A-Z]", password):
        errors.append("Password must include at least one uppercase letter.")
    if not re.search(r"[a-z]", password):
        errors.append("Password must include at least one lowercase letter.")
    if not re.search(r"\d", password):
        errors.append("Password must include at least one digit.")
    if not re.search(r"[!@#$%^&*(),.?\":{}|<>_\-+=\[\]\\\/]", password):
        errors.append("Password must include at least one special character.")
    if password.lower() in COMMON_PASSWORDS:
        errors.append("Password is too common.")
    return len(errors) == 0, errors
