from enum import Enum
from typing import Optional
from pydantic import BaseModel, Field, field_validator


class ReactionCategory(str, Enum):
    """Category of nuclear reaction."""
    FUSION = "fusion"
    FISSION = "fission"
    DECAY = "decay"
    CAPTURE = "capture"


class Reaction(BaseModel):
    """Nuclear reaction data model."""
    id: str = Field(..., description="Unique identifier")
    name: str = Field(..., description="Human-readable name")
    category: ReactionCategory = Field(..., description="Reaction category")
    reactants: list[str] = Field(..., min_length=1, description="Reactant nuclides")
    products: list[str] = Field(..., min_length=1, description="Product nuclides")
    explanation: str = Field(..., description="Educational description")
    energyDescriptor: str = Field(..., description="Qualitative energy descriptor")
    qValueMeV: Optional[float] = Field(None, description="Energy release in MeV")
    sourceReference: str = Field(..., description="Data source citation")

    @field_validator('qValueMeV')
    @classmethod
    def validate_q_value(cls, v: Optional[float]) -> Optional[float]:
        """Validate Q-value is within reasonable bounds."""
        if v is not None and (v < 0 or v > 300):
            raise ValueError("qValueMeV must be between 0 and 300 MeV")
        return v


class ReactionSummary(BaseModel):
    """Abbreviated reaction for list views."""
    id: str
    name: str
    category: ReactionCategory
