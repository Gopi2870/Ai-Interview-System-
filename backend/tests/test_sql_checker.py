from app.services.sql_checker import validate_readonly_sql


def test_validate_readonly_sql():
    assert validate_readonly_sql("SELECT id, name FROM users WHERE active = 1;")[0] is True
    assert validate_readonly_sql("DROP TABLE users;")[0] is False
    assert validate_readonly_sql("SHOW TABLES;")[0] is False
