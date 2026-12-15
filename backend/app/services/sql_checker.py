import re

DESTRUCTIVE_SQL = re.compile(r"\b(DROP|TRUNCATE|ALTER|DELETE|UPDATE|INSERT)\b", re.IGNORECASE)


def validate_readonly_sql(query: str) -> tuple[bool, str]:
    """Validate that a candidate SQL answer is a read-only SELECT query."""
    stripped = query.strip()
    if not stripped:
        return False, "SQL query cannot be empty."
    if DESTRUCTIVE_SQL.search(stripped):
        return False, "Only read-only SELECT queries are allowed."
    if not re.match(r"^(SELECT|WITH)\b", stripped, re.IGNORECASE):
        return False, "Query must begin with SELECT or WITH."
    return True, "ok"
