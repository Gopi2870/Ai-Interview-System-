from app.services.i18n_service import SUPPORTED_LOCALES, get_locale_greeting


def test_i18n_locales():
    assert len(SUPPORTED_LOCALES) == 5
    assert "Bienvenido" in get_locale_greeting("es")
    assert "Welcome" in get_locale_greeting("unknown")
