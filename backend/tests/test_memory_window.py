from app.services.memory_window import trim_conversation_window


def test_trim_conversation_window():
    msgs = [{"role": "system", "content": "sys"}] + [{"role": "user", "content": f"m{i}"} for i in range(10)]
    trimmed = trim_conversation_window(msgs, max_turns=3)
    assert len(trimmed) == 4
    assert trimmed[0]["role"] == "system"
    assert trimmed[-1]["content"] == "m9"
