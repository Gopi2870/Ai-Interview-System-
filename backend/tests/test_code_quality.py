from app.services.code_quality import analyze_code_quality


def test_analyze_code_quality():
    clean = 'def solve(x):\n    """Return doubled value."""\n    return x * 2\n'
    res = analyze_code_quality(clean)
    assert res["function_count"] == 1
    assert res["long_lines"] == []
    assert res["notes"] == []
