from app.services.complexity_analyzer import estimate_time_complexity


def test_estimate_time_complexity():
    assert estimate_time_complexity("def f(x): return x + 1") == "O(1)"
    assert estimate_time_complexity("def f(arr):\n  for x in arr:\n    pass") == "O(n)"
    assert estimate_time_complexity("def f(arr):\n  for i in arr:\n    for j in arr:\n      pass") == "O(n^2)"
