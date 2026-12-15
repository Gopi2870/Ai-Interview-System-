# Security Policy & Production Checklist

## Implemented Controls
- **Secrets Hygiene:** `.env`, `*.db`, `chroma_db/`, and `uploads/` are excluded via `.gitignore`.
- **Password Policy:** `validate_password_strength` enforces length, character classes, and common-password rejection.
- **Rate Limiting & Lockout:** `SlidingWindowRateLimiter` and `LoginLockoutTracker` protect auth endpoints.
- **HTTP Hardening:** `SecurityHeadersMiddleware` sets `nosniff`, `DENY`, and `Referrer-Policy`.
- **Input & Sandbox Safety:** `sanitize_text`, `detect_prompt_injection`, `validate_python_safety`, and `validate_readonly_sql`.
- **API Keys & Webhooks:** SHA-256 hashed scoped keys (`APIKeyManager`) and HMAC-SHA256 webhook signatures.
