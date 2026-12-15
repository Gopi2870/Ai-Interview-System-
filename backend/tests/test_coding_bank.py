from app.services.coding_bank import CHALLENGES, get_challenge


def test_coding_bank():
    assert len(CHALLENGES) == 3
    c = get_challenge("two-sum")
    assert c is not None
    assert c.function_name == "two_sum"
    assert get_challenge("missing") is None
