from app.services.code_sandbox import execute_safe_function, validate_python_safety


def test_code_sandbox_allows_pure_function():
    code = "def add(a, b):\n    return a + b\n"
    res = execute_safe_function(code, "add", (2, 3))
    assert res["ok"] is True
    assert res["result"] == 5


def test_code_sandbox_blocks_imports():
    ok, msg = validate_python_safety("import os\nos.system('ls')")
    assert ok is False
    assert "Import" in msg
