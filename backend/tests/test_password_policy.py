from app.core.password_policy import validate_password_strength


def test_strong_password_passes():
    ok, errors = validate_password_strength("Str0ng!Pass2026")
    assert ok is True
    assert errors == []


def test_weak_passwords_fail():
    ok, errors = validate_password_strength("abc")
    assert ok is False
    assert len(errors) >= 3

    ok_common, errors_common = validate_password_strength("Password1!")
    assert ok_common is True
    ok_common2, _ = validate_password_strength("admin123")
    assert ok_common2 is False
