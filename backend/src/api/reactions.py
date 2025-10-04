"""API routes for nuclear reactions."""
from fastapi import APIRouter, HTTPException
from src.models.reaction import Reaction, ReactionSummary
from src.services.reaction_loader import ReactionLoader
from src.core.logging import log_reaction_selection


router = APIRouter(prefix="/api/v1")
loader = ReactionLoader()


@router.get("/reactions", response_model=list[ReactionSummary])
async def list_reactions():
    """List all available nuclear reactions."""
    return loader.get_reaction_summaries()


@router.get("/reactions/{reaction_id}", response_model=Reaction)
async def get_reaction(reaction_id: str):
    """Get detailed information about a specific reaction."""
    reaction = loader.get_reaction_by_id(reaction_id)

    if reaction is None:
        raise HTTPException(
            status_code=404,
            detail={
                "error": f"Reaction with id '{reaction_id}' not found",
                "code": "REACTION_NOT_FOUND"
            }
        )

    # Log the selection event
    log_reaction_selection(reaction_id)

    return reaction
