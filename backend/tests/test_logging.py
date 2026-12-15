import logging
from app.core.logging_config import configure_logging, get_logger


def test_configure_logging_sets_level():
    logger = configure_logging(level="DEBUG", service_name="test-service")
    assert logger.level == logging.DEBUG
    assert len(logger.handlers) >= 1


def test_get_logger_namespace():
    child = get_logger("auth")
    assert child.name == "ai-interview-coach.auth"
    root = get_logger()
    assert root.name == "ai-interview-coach"
