import ast
from typing import Dict, List


def analyze_code_quality(code: str) -> Dict[str, object]:
    """Inspect candidate Python code for docstrings, line length, and function count."""
    lines = code.splitlines()
    long_lines = [idx + 1 for idx, line in enumerate(lines) if len(line) > 100]
    tree = ast.parse(code)
    functions = [n for n in ast.walk(tree) if isinstance(n, ast.FunctionDef)]
    with_docstrings = sum(1 for fn in functions if ast.get_docstring(fn))
    notes: List[str] = []
    if long_lines:
        notes.append(f"Lines exceeding 100 chars: {long_lines}")
    if functions and with_docstrings == 0:
        notes.append("Consider adding docstrings to functions for readability.")
    return {
        "line_count": len(lines),
        "function_count": len(functions),
        "long_lines": long_lines,
        "notes": notes,
    }
