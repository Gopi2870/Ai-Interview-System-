import logging
import sys
from typing import Optional


def configure_logging(level: str = "INFO", service_name: str = "ai-interview-coach") -> logging.Logger:
    """Configure structured application logging for the backend service."""
    log_level = getattr(logging, level.upper(), logging.INFO)
    logger = logging.getLogger(service_name)
    logger.setLevel(log_level)

    if not logger.handlers:
        handler = logging.StreamHandler(sys.stdout)
        handler.setLevel(log_level)
        formatter = logging.Formatter(
            fmt="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
            datefmt="%Y-%m-%dT%H:%M:%S",
        )
        handler.setFormatter(formatter)
        logger.addHandler(handler)

    logger.propagate = False
    return logger


def get_logger(name: Optional[str] = None) -> logging.Logger:
    """Return a child logger under the main application logger."""
    base = "ai-interview-coach"
    if not name:
        return logging.getLogger(base)
    return logging.getLogger(f"{base}.{name}")
