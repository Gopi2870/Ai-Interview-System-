from app.services.llm_router import LLMProviderRouter


def test_llm_router_fallback_and_registered():
    router = LLMProviderRouter()
    res_mock = router.generate("Ask a Python question")
    assert res_mock["provider"] == "mock"
    assert "[MOCK RESPONSE]" in res_mock["output"]

    router.register("openai", lambda p: f"GPT: {p}")
    res_openai = router.generate("Explain GIL", preferred="gemini")
    assert res_openai["provider"] == "openai"
    assert res_openai["output"] == "GPT: Explain GIL"
