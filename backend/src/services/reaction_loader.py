"""Service for loading and managing reaction data."""
from src.models.reaction import Reaction, ReactionSummary
from src.data import reactions_dataset


class ReactionLoader:
    """Loads and provides access to reaction data."""

    def get_all_reactions(self) -> list[Reaction]:
        """Retrieve all available reactions."""
        return reactions_dataset.get_all_reactions()

    def get_reaction_summaries(self) -> list[ReactionSummary]:
        """Retrieve abbreviated reaction list."""
        reactions = self.get_all_reactions()
        return [
            ReactionSummary(
                id=r.id,
                name=r.name,
                category=r.category
            )
            for r in reactions
        ]

    def get_reaction_by_id(self, reaction_id: str) -> Reaction | None:
        """Retrieve a specific reaction by ID."""
        return reactions_dataset.get_reaction_by_id(reaction_id)
