from typing import Dict

SUPPORTED_LOCALES: Dict[str, dict] = {
    "en": {"name": "English", "greeting": "Welcome to your AI interview session."},
    "es": {"name": "Español", "greeting": "Bienvenido a tu sesión de entrevista con IA."},
    "fr": {"name": "Français", "greeting": "Bienvenue dans votre session d'entretien IA."},
    "de": {"name": "Deutsch", "greeting": "Willkommen zu Ihrem KI-Interview."},
    "hi": {"name": "हिन्दी", "greeting": "आपके AI साक्षात्कार सत्र में आपका स्वागत है।"},
}


def get_locale_greeting(locale: str) -> str:
    return SUPPORTED_LOCALES.get(locale, SUPPORTED_LOCALES["en"])["greeting"]
