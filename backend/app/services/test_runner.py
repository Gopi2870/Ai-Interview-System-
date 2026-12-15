from typing import Any, Dict, List, Tuple
from app.services.code_sandbox import execute_safe_function


def run_test_cases(code: str, fn_name: str, cases: List[Tuple[tuple, Any]]) -> Dict[str, object]:
    """Run multiple (args_tuple, expected) test cases against a sandboxed function."""
    passed = 0
    details = []
    for args, expected in cases:
        outcome = execute_safe_function(code, fn_name, args)
        ok = outcome["ok"] and outcome["result"] == expected
        if ok:
            passed += 1
        details.append({"args": args, "expected": expected, "actual": outcome["result"], "passed": ok})

    total = len(cases)
    pass_rate = round((passed / total) * 100.0, 1) if total else 0.0
    return {"passed": passed, "total": total, "pass_rate": pass_rate, "details": details}
