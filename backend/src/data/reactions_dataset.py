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
        sourceReference="IAEA Nuclear Data Services",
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
        sourceReference="NIST Physical Reference Data",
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
        sourceReference="IAEA Nuclear Data Services",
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
        sourceReference="NIST Physical Reference Data",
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
        sourceReference="IAEA Nuclear Data Services",
    ),
    Reaction(
        id="helium3-deuterium-fusion",
        name="Helium-3 Deuterium Fusion",
        category=ReactionCategory.FUSION,
        reactants=["He-3", "H-2"],
        products=["He-4", "H-1"],
        explanation=(
            "Helium-3 and deuterium fuse to produce helium-4 and a proton. "
            "This aneutronic fusion reaction is attractive for future fusion reactors "
            "as it produces fewer neutrons than D-T fusion."
        ),
        energyDescriptor="High energy release",
        qValueMeV=18.3,
        sourceReference="NIST Physical Reference Data",
    ),
    Reaction(
        id="carbon-nitrogen-oxygen-cycle",
        name="CNO Cycle (First Step)",
        category=ReactionCategory.FUSION,
        reactants=["C-12", "H-1"],
        products=["N-13", "γ"],
        explanation=(
            "The first step of the CNO cycle, which is the dominant fusion process in "
            "stars more massive than the Sun. Carbon-12 captures a proton and emits a "
            "gamma ray, producing nitrogen-13."
        ),
        energyDescriptor="Moderate energy release",
        qValueMeV=1.95,
        sourceReference="IAEA Nuclear Data Services",
    ),
    Reaction(
        id="plutonium239-fission",
        name="Pu-239 Thermal Fission",
        category=ReactionCategory.FISSION,
        reactants=["Pu-239", "n"],
        products=["Xe-134", "Zr-103", "3n"],
        explanation=(
            "Plutonium-239 undergoes fission when it absorbs a thermal neutron. "
            "This is one of many possible fission pathways, commonly used in nuclear "
            "reactors and weapons. Releases multiple neutrons for chain reactions."
        ),
        energyDescriptor="Extremely high energy release",
        qValueMeV=207.0,
        sourceReference="IAEA Nuclear Data Services",
    ),
    Reaction(
        id="tritium-beta-decay",
        name="Tritium Beta− Decay",
        category=ReactionCategory.DECAY,
        reactants=["H-3"],
        products=["He-3", "e−", "ν̅e"],
        explanation=(
            "Tritium is radioactive and undergoes beta-minus decay with a half-life "
            "of 12.3 years, transforming into helium-3 by emitting an electron and "
            "electron antineutrino."
        ),
        energyDescriptor="Very low energy release",
        qValueMeV=0.0186,
        sourceReference="NIST Physical Reference Data",
    ),
    Reaction(
        id="carbon14-beta-decay",
        name="C-14 Beta− Decay",
        category=ReactionCategory.DECAY,
        reactants=["C-14"],
        products=["N-14", "e−", "ν̅e"],
        explanation=(
            "Carbon-14 undergoes beta-minus decay with a half-life of 5,730 years, "
            "transforming into nitrogen-14. This decay is the basis for radiocarbon "
            "dating used in archaeology and geology."
        ),
        energyDescriptor="Very low energy release",
        qValueMeV=0.156,
        sourceReference="IAEA Nuclear Data Services",
    ),
    Reaction(
        id="lithium-deuterium-fusion",
        name="Lithium-6 Deuterium Fusion",
        category=ReactionCategory.FUSION,
        reactants=["Li-6", "H-2"],
        products=["2He-4"],
        explanation=(
            "Lithium-6 reacts with deuterium to produce two helium-4 nuclei. "
            "This aneutronic fusion reaction has potential applications in advanced "
            "fusion reactors and produces no neutrons."
        ),
        energyDescriptor="Very high energy release",
        qValueMeV=22.4,
        sourceReference="NIST Physical Reference Data",
    ),
    Reaction(
        id="boron-proton-fusion",
        name="Boron-11 Proton Fusion",
        category=ReactionCategory.FUSION,
        reactants=["B-11", "H-1"],
        products=["3He-4"],
        explanation=(
            "Boron-11 and a proton fuse to produce three helium-4 nuclei. "
            "This is considered the 'holy grail' of aneutronic fusion - producing "
            "no neutrons and only charged particles, making it extremely clean."
        ),
        energyDescriptor="Very high energy release",
        qValueMeV=8.7,
        sourceReference="IAEA Nuclear Data Services",
    ),
    Reaction(
        id="radium226-alpha-decay",
        name="Ra-226 Alpha Decay",
        category=ReactionCategory.DECAY,
        reactants=["Ra-226"],
        products=["Rn-222", "α"],
        explanation=(
            "Radium-226 decays by alpha emission with a half-life of 1,600 years, "
            "producing radon-222 gas. This decay is historically significant as radium "
            "was studied by Marie and Pierre Curie."
        ),
        energyDescriptor="Low energy release",
        qValueMeV=4.87,
        sourceReference="NIST Physical Reference Data",
    ),
    Reaction(
        id="thorium232-capture",
        name="Th-232 Neutron Capture",
        category=ReactionCategory.FISSION,
        reactants=["Th-232", "n"],
        products=["Th-233", "γ"],
        explanation=(
            "Thorium-232 captures a neutron and emits a gamma ray, producing thorium-233. "
            "This is the first step in the thorium fuel cycle, which can breed fissile "
            "U-233 for use in advanced nuclear reactors."
        ),
        energyDescriptor="Low energy release",
        qValueMeV=4.79,
        sourceReference="IAEA Nuclear Data Services",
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
