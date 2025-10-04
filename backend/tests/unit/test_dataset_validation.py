import pytest
from pydantic import ValidationError


def test_valid_reaction_passes_validation():
    """Unit test: valid reaction data passes schema validation."""
    from src.models.reaction import Reaction

    valid_data = {
        "id": "test-reaction",
        "name": "Test Reaction",
        "category": "fusion",
        "reactants": ["H-1", "H-1"],
        "products": ["He-2"],
        "explanation": "Test explanation",
        "energyDescriptor": "High energy release",
        "sourceReference": "Test source"
    }

    reaction = Reaction(**valid_data)
    assert reaction.id == "test-reaction"
    assert len(reaction.reactants) == 2
    assert len(reaction.products) == 1


def test_reaction_requires_non_empty_reactants():
    """Unit test: reaction validation rejects empty reactants."""
    from src.models.reaction import Reaction

    invalid_data = {
        "id": "test-reaction",
        "name": "Test Reaction",
        "category": "fusion",
        "reactants": [],
        "products": ["He-2"],
        "explanation": "Test explanation",
        "energyDescriptor": "High energy release",
        "sourceReference": "Test source"
    }

    with pytest.raises(ValidationError):
        Reaction(**invalid_data)


def test_reaction_validates_category_enum():
    """Unit test: reaction validation enforces category enum."""
    from src.models.reaction import Reaction

    invalid_data = {
        "id": "test-reaction",
        "name": "Test Reaction",
        "category": "invalid-category",
        "reactants": ["H-1"],
        "products": ["He-2"],
        "explanation": "Test explanation",
        "energyDescriptor": "High energy release",
        "sourceReference": "Test source"
    }

    with pytest.raises(ValidationError):
        Reaction(**invalid_data)


def test_reaction_optional_q_value():
    """Unit test: qValueMeV is optional."""
    from src.models.reaction import Reaction

    data_without_q = {
        "id": "test-reaction",
        "name": "Test Reaction",
        "category": "fusion",
        "reactants": ["H-1"],
        "products": ["He-2"],
        "explanation": "Test explanation",
        "energyDescriptor": "High energy release",
        "sourceReference": "Test source"
    }

    reaction = Reaction(**data_without_q)
    assert reaction.qValueMeV is None

    data_with_q = {**data_without_q, "qValueMeV": 17.6}
    reaction_with_q = Reaction(**data_with_q)
    assert reaction_with_q.qValueMeV == 17.6
