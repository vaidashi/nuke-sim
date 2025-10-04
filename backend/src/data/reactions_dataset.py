"""Static dataset of nuclear reactions."""
from src.models.reaction import Reaction, ReactionCategory


REACTIONS = [
    Reaction(
        id="proton-proton-fusion",
        name="Proton-Proton Fusion",
        category=ReactionCategory.FUSION,
        reactants=["H-1", "H-1"],
        products=["H-2", "e+", "νe"],
        explanation=(
            "The proton-proton chain is the dominant fusion process in stars like our Sun. "
            "Two protons fuse to form deuterium, releasing a positron and electron neutrino."
        ),
        energyDescriptor="Moderate energy release",
        qValueMeV=None,
        sourceReference="IAEA Nuclear Data Services"
    ),
    Reaction(
        id="dt-fusion",
        name="Deuterium-Tritium Fusion",
        category=ReactionCategory.FUSION,
        reactants=["H-2", "H-3"],
        products=["He-4", "n"],
        explanation=(
            "D-T fusion is the most efficient fusion reaction for terrestrial reactors. "
            "Deuterium and tritium fuse to produce helium-4 and a high-energy neutron."
        ),
        energyDescriptor="Very high energy release",
        qValueMeV=17.6,
        sourceReference="NIST Physical Reference Data"
    ),
    Reaction(
        id="u235-fission",
        name="U-235 Thermal Fission",
        category=ReactionCategory.FISSION,
        reactants=["U-235", "n"],
        products=["Ba-141", "Kr-92", "3n"],
        explanation=(
            "Uranium-235 absorbs a thermal neutron and undergoes fission into lighter nuclei. "
            "This is one of many possible fission pathways, releasing multiple neutrons that "
            "can sustain a chain reaction."
        ),
        energyDescriptor="Extremely high energy release",
        qValueMeV=200.0,
        sourceReference="IAEA Nuclear Data Services"
    ),
    Reaction(
        id="u238-alpha-decay",
        name="U-238 Alpha Decay",
        category=ReactionCategory.DECAY,
        reactants=["U-238"],
        products=["Th-234", "α"],
        explanation=(
            "Uranium-238 is radioactive and decays by emitting an alpha particle "
            "(helium-4 nucleus), transforming into thorium-234. This decay has a "
            "half-life of 4.5 billion years."
        ),
        energyDescriptor="Low energy release",
        qValueMeV=None,
        sourceReference="NIST Physical Reference Data"
    ),
    Reaction(
        id="neutron-beta-decay",
        name="Neutron Beta− Decay",
        category=ReactionCategory.DECAY,
        reactants=["n"],
        products=["p", "e−", "ν̅e"],
        explanation=(
            "A free neutron undergoes beta-minus decay, transforming into a proton, "
            "electron, and electron antineutrino. Free neutron half-life is approximately "
            "10 minutes."
        ),
        energyDescriptor="Very low energy release",
        qValueMeV=None,
        sourceReference="IAEA Nuclear Data Services"
    ),
]


def get_all_reactions() -> list[Reaction]:
    """Return all available reactions."""
    return REACTIONS


def get_reaction_by_id(reaction_id: str) -> Reaction | None:
    """Get a specific reaction by ID."""
    for reaction in REACTIONS:
        if reaction.id == reaction_id:
            return reaction
    return None
