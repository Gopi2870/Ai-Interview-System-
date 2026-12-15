from app.services.persona_service import get_persona, list_personas


def test_persona_registry():
    personas = list_personas()
    assert len(personas) == 4
    assert get_persona("faang").strictness == 5
    assert get_persona("unknown_key").key == "mentor"
