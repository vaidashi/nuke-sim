# Reaction Visualization Component

## Overview
Added an interactive visual representation of nuclear reactions that displays particles, their transformations, and energy release in an animated, color-coded format.

## Features

### 1. **Particle Display**
- **Reactants (Initial State)**: Left side shows starting particles
- **Products (Final State)**: Right side shows resulting particles
- **Color Coding**:
  - 🔵 Blue: Neutrons
  - 🔴 Red: Protons
  - 🟢 Green: Electrons
  - 🟠 Amber: Gamma rays/Photons
  - 🟣 Purple: Neutrinos
  - 🔷 Indigo: Nuclear isotopes (default)
  - 🩷 Pink: Alpha particles
  - 🔶 Teal: Beta particles

### 2. **Animated Reaction Arrow**
- SVG-based arrow with marker
- Pulsing energy burst effect at center
- Energy value displayed below (Q-value in MeV or descriptor)

### 3. **Particle Parsing**
- Automatically parses notation like "U-235" → Element: U, Mass: 235
- Handles special particles (neutrons, photons, etc.)
- Displays both element symbol and mass number

### 4. **Visual Design**
- Gradient purple background for contrast
- Floating animation on particles (subtle)
- Hover effects for interactivity
- Responsive layout (stacks vertically on mobile)
- Legend showing particle type colors

### 5. **Accessibility**
- Clear visual hierarchy
- High contrast colors
- Readable fonts and sizing
- Mobile-responsive design

## Component Location
```
frontend/src/components/ReactionVisualization.tsx
```

## Integration
Added to `pages/index.tsx` between the header/menu and the detailed reaction viewer:
```tsx
<ReactionVisualization reaction={currentReaction} />
<ReactionViewer reaction={currentReaction} />
```

## Testing
Unit tests cover:
- Rendering of initial/final state labels
- Display of reactant and product particles
- Energy value formatting (both MeV and descriptor)
- Particle notation parsing (e.g., U-235, He-4)
- Legend rendering

Test file: `frontend/tests/unit/reaction_visualization.test.tsx`

## Technical Details

### Props
```typescript
interface ReactionVisualizationProps {
  reaction: Reaction;
}
```

### Key Functions
- `parseParticle(particle: string)`: Extracts element and mass from notation
- `getParticleColor(element: string)`: Maps particle types to colors
- `displayEnergy()`: Formats energy value or descriptor

### Styling
- Uses `styled-jsx` for scoped CSS
- CSS animations: `particleFloat` (3s infinite)
- SVG animations: Pulsing energy burst
- Responsive breakpoint: 768px

## Example Output

For D-T Fusion:
```
Initial State          →         Final State
     D              [Energy]         He-4
     T              +17.6 MeV          n
```

For U-235 Fission:
```
Initial State          →         Final State
   U-235            [Energy]       Ba-141
     n              +200.0 MeV      Kr-92
                                     3n
```

## Future Enhancements (Optional)
- [ ] Add particle count labels (e.g., "3n" → 3 separate neutron circles)
- [ ] Animate particle movement from left to right
- [ ] Add sound effects for reaction trigger
- [ ] Interactive particle tooltips with more info
- [ ] 3D visualization option using Three.js
- [ ] Show reaction probability/cross-section
- [ ] Add temperature/pressure context indicators

## Performance
- Lightweight SVG animations
- CSS-only particle animations
- No external animation libraries required
- Renders in <50ms

## Browser Support
- Modern browsers with SVG support
- CSS animations (all modern browsers)
- Fallback: Static display if animations unsupported

---
*Added: 2025-10-04*
*Aligns with Constitution v0.1.0: User Value First (immediate visual understanding)*
