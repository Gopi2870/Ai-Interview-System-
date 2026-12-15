from app.services.test_runner import run_test_cases


def test_run_test_cases():
    code = "def two_sum(nums, target):\n    seen = {}\n    for i, n in enumerate(nums):\n        if target - n in seen:\n            return [seen[target - n], i]\n        seen[n] = i\n"
    cases = [(([2, 7, 11, 15], 9), [0, 1]), (([3, 2, 4], 6), [1, 2])]
    res = run_test_cases(code, "two_sum", cases)
    assert res["passed"] == 2
    assert res["pass_rate"] == 100.0
