from typing import Callable, Dict, Optional


class LLMProviderRouter:
    """Route generation requests across configured LLM providers with safe mock fallback."""

    def __init__(self, providers: Optional[Dict[str, Callable[[str], str]]] = None):
        self._providers: Dict[str, Callable[[str], str]] = providers or {}

    def register(self, name: str, handler: Callable[[str], str]) -> None:
        self._providers[name] = handler

    def generate(self, prompt: str, preferred: str = "gemini") -> dict:
        if preferred in self._providers:
            return {"provider": preferred, "output": self._providers[preferred](prompt)}
        for name, handler in self._providers.items():
            return {"provider": name, "output": handler(prompt)}
        return {"provider": "mock", "output": f"[MOCK RESPONSE] {prompt[:120]}"}
