import ast
from typing import Dict

FORBIDDEN_NODES = (ast.Import, ast.ImportFrom)
FORBIDDEN_CALLS = {"eval", "exec", "open", "__import__", "compile"}


def validate_python_safety(code: str) -> tuple[bool, str]:
    """Ensure candidate Python snippet contains no imports or unsafe builtins."""
    try:
        tree = ast.parse(code)
    except SyntaxError as exc:
        return False, f"Syntax error: {exc.msg}"

    for node in ast.walk(tree):
        if isinstance(node, FORBIDDEN_NODES):
            return False, "Import statements are not permitted in sandbox."
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name):
            if node.func.id in FORBIDDEN_CALLS:
                return False, f"Call to '{node.func.id}' is not permitted."
    return True, "ok"


def execute_safe_function(code: str, fn_name: str, args: tuple) -> Dict[str, object]:
    """Execute a pure Python function in a restricted namespace."""
    safe, reason = validate_python_safety(code)
    if not safe:
        return {"ok": False, "error": reason, "result": None}

    safe_builtins = {"len": len, "range": range, "enumerate": enumerate, "min": min, "max": max, "sum": sum, "dict": dict, "list": list, "set": set}
    env: Dict[str, object] = {}
    exec(compile(code, "<sandbox>", "exec"), {"__builtins__": safe_builtins}, env)
    fn = env.get(fn_name)
    if not callable(fn):
        return {"ok": False, "error": f"Function '{fn_name}' not found.", "result": None}
    return {"ok": True, "error": None, "result": fn(*args)}
