import json
from datetime import datetime


def test_logging_event_structure():
    """Unit test: logging event has correct JSON structure."""
    from src.core.logging import log_reaction_selection

    # Mock logger by capturing the output
    logged_events = []

    def mock_logger(message: str):
        logged_events.append(json.loads(message))

    log_reaction_selection("test-reaction-id", logger_func=mock_logger)

    assert len(logged_events) == 1
    event = logged_events[0]

    assert "timestamp" in event
    assert "level" in event
    assert "event" in event
    assert "reactionId" in event

    assert event["level"] == "INFO"
    assert event["event"] == "reaction.selected"
    assert event["reactionId"] == "test-reaction-id"

    # Validate timestamp is ISO8601
    datetime.fromisoformat(event["timestamp"].replace('Z', '+00:00'))
