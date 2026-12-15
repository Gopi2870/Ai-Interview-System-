import ast


def _max_loop_depth(node: ast.AST, depth: int = 0) -> int:
    next_depth = depth + 1 if isinstance(node, (ast.For, ast.While)) else depth
    children = list(ast.iter_child_nodes(node))
    if not children:
        return next_depth
    return max(_max_loop_depth(child, next_depth) for child in children)


def estimate_time_complexity(code: str) -> str:
    """Estimate Big-O time complexity heuristically from AST loop nesting depth."""
    tree = ast.parse(code)
    max_depth = _max_loop_depth(tree)
    if max_depth == 0:
        return "O(1)"
    if max_depth == 1:
        return "O(n)"
    if max_depth == 2:
        return "O(n^2)"
    return f"O(n^{max_depth})"
