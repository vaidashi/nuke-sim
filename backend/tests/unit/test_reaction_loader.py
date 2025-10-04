import pytest


def test_reaction_loader_returns_five_reactions():
    """Unit test: reaction loader returns all five expected reaction IDs."""
    from src.services.reaction_loader import ReactionLoader

    loader = ReactionLoader()
    reactions = loader.get_all_reactions()

    assert len(reactions) == 5

    expected_ids = {
        "proton-proton-fusion",
        "dt-fusion",
        "u235-fission",
        "u238-alpha-decay",
        "neutron-beta-decay"
    }

    actual_ids = {r.id for r in reactions}
    assert actual_ids == expected_ids


def test_reaction_loader_returns_specific_reaction():
    """Unit test: reaction loader can retrieve reaction by ID."""
    from src.services.reaction_loader import ReactionLoader

    loader = ReactionLoader()
    reaction = loader.get_reaction_by_id("dt-fusion")

    assert reaction is not None
    assert reaction.id == "dt-fusion"
    assert reaction.name == "Deuterium-Tritium Fusion"


def test_reaction_loader_returns_none_for_unknown_id():
    """Unit test: reaction loader returns None for unknown ID."""
    from src.services.reaction_loader import ReactionLoader

    loader = ReactionLoader()
    reaction = loader.get_reaction_by_id("unknown-id")

    assert reaction is None
