"""Structured logging utilities."""
import json
import sys
from datetime import datetime, timezone
from typing import Callable


def log_reaction_selection(
    reaction_id: str,
    logger_func: Callable[[str], None] | None = None
) -> None:
    """Log a reaction selection event in structured JSON format.

    Args:
        reaction_id: ID of the selected reaction
        logger_func: Optional custom logging function (for testing)
    """
    event = {
        "timestamp": datetime.now(timezone.utc).isoformat(),
        "level": "INFO",
        "event": "reaction.selected",
        "reactionId": reaction_id
    }

    log_message = json.dumps(event)

    if logger_func:
        logger_func(log_message)
    else:
        print(log_message, file=sys.stdout, flush=True)
