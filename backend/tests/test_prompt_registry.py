import pytest
from app.services.prompt_registry import render_prompt


def test_render_prompt_success():
    prompt = render_prompt("interview_question:v1", role="Backend Engineer", difficulty="hard", topic="Caching")
    assert "Backend Engineer" in prompt
    assert "Caching" in prompt


def test_render_prompt_missing_key():
    with pytest.raises(KeyError):
        render_prompt("nonexistent:v9")
