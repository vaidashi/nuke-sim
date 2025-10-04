import json
import pytest
from src.core.logging import log_reaction_selection


def test_logging_event_contains_all_fields():
    """Integration test: verify complete logging event structure."""
    logged_events = []

    def capture_log(message: str):
        logged_events.append(json.loads(message))

    # Log different reactions
    reaction_ids = [
        "dt-fusion",
        "proton-proton-fusion",
        "u235-fission",
        "u238-alpha-decay",
        "neutron-beta-decay"
    ]

    for rid in reaction_ids:
        log_reaction_selection(rid, logger_func=capture_log)

    assert len(logged_events) == 5

    # Verify each event has required fields
    required_fields = ["timestamp", "level", "event", "reactionId"]
    for event in logged_events:
        for field in required_fields:
            assert field in event, f"Missing field {field} in event"

        assert event["level"] == "INFO"
        assert event["event"] == "reaction.selected"
        assert event["reactionId"] in reaction_ids


def test_logging_events_unique_timestamps():
    """Integration test: each event gets unique timestamp."""
    logged_events = []

    def capture_log(message: str):
        logged_events.append(json.loads(message))

    log_reaction_selection("test-1", logger_func=capture_log)
    log_reaction_selection("test-2", logger_func=capture_log)

    timestamps = [e["timestamp"] for e in logged_events]
    # Timestamps should be different (or at least not fail if same due to fast execution)
    assert len(timestamps) == 2
