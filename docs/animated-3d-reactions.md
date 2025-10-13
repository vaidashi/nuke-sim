# Animated 3D Nuclear Reactions

## 🎬 Overview

Enhanced 3D visualization with **animated nuclear reaction sequences** showing particles colliding, exploding, and transforming in real-time using physics-based animations.

## 🚀 New Libraries

### @react-spring/three
- **Purpose**: Physics-based animations for 3D objects
- **Version**: ^9.7.0
- **Why**: Smooth, natural motion with spring physics
- **Used for**: Particle movement, scaling, collision effects

### maath (Math utilities)
- **Purpose**: Advanced 3D math operations
- **Version**: ^0.10.0
- **Why**: Optimized vector operations and easing functions
- **Used for**: Particle trajectories, interpolation

## 🎭 Animation Sequence

### Phase 1: Reactant Entry (0-2s)
```
Reactants enter from the left side
↓
Each particle appears with delay (0.5s apart)
↓
Particles move toward center with trail effects
↓
Floating + rotating animation during movement
```

### Phase 2: Collision (2-2.5s)
```
Particles reach collision point at center
↓
Particles scale down and disappear
↓
EXPLOSION EFFECT:
  • Expanding sphere
  • Particle sparkles (50 particles)
  • Light flash
  • Rotation effects
```

### Phase 3: Product Emergence (2.5-4s)
```
Products appear from collision center
↓
Scale up with "wobbly" spring effect
↓
Move to final positions on the right
↓
Continue floating animation
```

### Phase 4: Steady State (4s+)
```
Products remain visible
↓
Subtle oscillation animation
↓
User can rotate/zoom/pan
↓
"Replay" button available
```

## 🎨 Visual Effects

### 1. **Particle Trails**
- Length: 8 units for reactants, 6 for products
- Attenuation: Fades with distance (t * t)
- Color: Matches particle type
- Updates in real-time as particles move

### 2. **Glow Effects**
- Outer sphere: 0.35 radius, 20% opacity
- Inner sphere: 0.25 radius, metallic material
- Emissive intensity: 0.5-0.6
- Color: Type-specific (neutron blue, proton red, etc.)

### 3. **Explosion Animation**
```javascript
Scale: 0 → 2 → 4 (expanding sphere)
Opacity: 0 → 1 → 0 (fade out)
Duration: ~500ms
Rotation: Multi-axis (x, y, z)
Color: Orange (#ff6600) to amber (#ff9500)
```

### 4. **Sparkles**
- Count: 50 particles
- Scale: 3 units spread
- Speed: 2x
- Color: Amber (#ff9500)
- Opacity: 0.8

### 5. **Light Flash**
- Type: Point light
- Intensity: 5
- Color: Amber (#ff9500)
- Distance: 5 units
- Triggered on collision

## 📐 Animation Timing

| Event | Delay | Duration | Config |
|-------|-------|----------|--------|
| First reactant | 0ms | 1500ms | slow |
| Second reactant | 500ms | 1500ms | slow |
| Third reactant | 1000ms | 1500ms | slow |
| Collision | 2000ms | 500ms | fast |
| Explosion | 2000ms | 500ms | wobbly |
| First product | 2500ms | 800ms | wobbly |
| Second product | 2700ms | 800ms | wobbly |
| Third product | 2900ms | 800ms | wobbly |

## 🎮 Interactive Features

### Replay Button
```typescript
onClick={() => setKey(prev => prev + 1)
```
- Remounts entire Canvas
- Resets all animation states
- Restarts from beginning
- Button located below visualization

### Camera Controls
- **Drag**: Rotate view (disabled auto-rotate)
- **Scroll**: Zoom in/out (5-20 units)
- **Damping**: Smooth motion (factor: 0.05)
- **Pan**: Right-click + drag enabled

### Three View Modes
1. **2D View** (📊) - Static diagram
2. **3D Interactive** (🎮) - Manual control
3. **Animated 3D** (🎬) - Automatic sequence ← NEW!

## 🔧 Technical Implementation

### Component Structure
```
ReactionAnimated3D
├─ Canvas (with key for reset)
├─ AnimatedReactionScene
│  ├─ Lighting (ambient + point + spot)
│  ├─ AnimatedParticle × N (reactants)
│  ├─ CollisionExplosion
│  ├─ ProductParticle × M (products)
│  ├─ Text labels (energy, stage names)
│  └─ OrbitControls
├─ Replay button
└─ Controls hint
```

### Animation State Management
```typescript
// Particle animation
const { position } = useSpring({
  from: { position: startPosition },
  to: async (next) => {
    await delay(delay);
    await next({ position: collisionPoint });
    setHasCollided(true);
  },
  config: config.slow, // Spring physics
});

// Scale animation
const { scale } = useSpring({
  scale: hasCollided ? [0, 0, 0] : [1, 1, 1],
  config: config.wobbly,
});
```

### Spring Configurations
```typescript
config.slow    // Smooth, gradual motion
config.wobbly  // Bouncy, energetic
config.fast    // Quick, snappy
Custom: { tension: 200, friction: 20 } // Explosion
```

## 🎯 Example Animations

### Fusion Reaction (D-T)
```
Timeline:
0.0s: D enters from left
0.5s: T enters from left
2.0s: Collision at center
2.0s: Explosion + sparkles + flash
2.5s: He-4 emerges
2.7s: Neutron emerges
4.0s: Animation complete
```

### Fission Reaction (U-235)
```
Timeline:
0.0s: U-235 enters from left
0.5s: Neutron enters from left
2.0s: Collision (nuclear fission!)
2.0s: LARGE explosion
2.5s: Ba-141 emerges
2.7s: Kr-92 emerges
2.9s: 3 neutrons emerge
4.5s: Animation complete
```

### Decay Reaction (C-14)
```
Timeline:
0.0s: C-14 appears (no collision)
1.0s: Decay animation
1.5s: N-14 emerges
1.7s: Electron emerges
1.9s: Antineutrino emerges
3.0s: Animation complete
```

## 📊 Performance Metrics

### Target Performance
- **Frame Rate**: 60fps
- **Animation Load**: <100ms
- **Memory**: +~20MB (animation states)
- **CPU**: Moderate (spring calculations)

### Optimization Techniques
- ✅ Memoized particle calculations
- ✅ Conditional rendering (explosion only when needed)
- ✅ Efficient spring configs
- ✅ Trail attenuation function
- ✅ Limited sparkle count (50)

### Performance Tips
```javascript
// Use useMemo for expensive calculations
const reactantParticles = useMemo(() => {
  return reaction.reactants.map(/* ... */);
}, [reaction.reactants]);

// Conditional rendering
{visible && <CollisionExplosion />}

// Efficient spring updates
useFrame((state) => {
  meshRef.current.rotation.y += 0.02; // Small increments
});
```

## 🎨 Styling & Design

### Color Scheme
- **Background**: Dark gradient (#0f0a1e to #1e1b4b)
- **Particles**: Type-specific (see particle colors)
- **Explosion**: Orange-amber spectrum
- **Text**: White with black outline
- **UI**: Purple gradient buttons

### Responsive Design
```css
Desktop (>768px):
  - Canvas height: 600px
  - Full controls visible
  
Mobile (<768px):
  - Canvas height: 450px
  - Compact button text
  - Touch-friendly controls
```

## 🧪 Testing

### Manual Testing Checklist
- [ ] Animation plays smoothly (60fps)
- [ ] Particles move from left to center
- [ ] Collision explosion triggers
- [ ] Products emerge from center
- [ ] Replay button resets animation
- [ ] All 15 reactions animate correctly
- [ ] Camera controls work during/after animation
- [ ] Mobile performance acceptable
- [ ] No memory leaks on repeated replays

### Edge Cases
- Single reactant (decay reactions)
- Multiple products (fission reactions)
- Quick reaction switches
- Rapid replay button clicks

## 📚 Usage Examples

### Basic Usage
```tsx
import ReactionAnimated3D from '@/components/ReactionAnimated3D';

<ReactionAnimated3D reaction={currentReaction} />
```

### With Toggle
```tsx
import VisualizationToggle from '@/components/VisualizationToggle';

<VisualizationToggle reaction={currentReaction} />
// User can switch between 2D, 3D, and Animated modes
```

## 🔮 Future Enhancements

### Potential Additions
1. **Sound Effects**
   - Collision sound
   - Particle whoosh sounds
   - Energy release audio

2. **Advanced Physics**
   - Particle spin visualization
   - Magnetic field lines
   - Energy wave propagation

3. **Educational Overlays**
   - Probability clouds
   - Cross-section diagrams
   - Real-time statistics

4. **Customization**
   - Animation speed control
   - Pause/resume functionality
   - Step-by-step mode
   - Particle path tracing

5. **Multi-Stage Reactions**
   - Chain reactions (U-235 → multiple steps)
   - Beta decay → gamma emission
   - CNO cycle complete sequence

## 🐛 Known Limitations

1. **Canvas Reset**: Full remount on replay (intentional)
2. **Mobile Performance**: May be slower on low-end devices
3. **Particle Count**: Limited to reaction participants (no extras)
4. **Timing**: Fixed delays (not customizable yet)

## 📖 API Reference

### ReactionAnimated3D Props
```typescript
interface ReactionAnimated3DProps {
  reaction: Reaction; // Full reaction object
}
```

### AnimatedParticle Props
```typescript
interface AnimatedParticleProps {
  startPosition: [number, number, number];
  endPosition: [number, number, number];
  color: string;
  label: string;
  mass?: string;
  delay: number;
  isReactant: boolean;
}
```

### ProductParticle Props
```typescript
interface ProductParticleProps {
  position: [number, number, number];
  color: string;
  label: string;
  mass?: string;
  delay: number;
  direction: [number, number, number];
}
```

### CollisionExplosion Props
```typescript
interface CollisionExplosionProps {
  delay: number; // Milliseconds before explosion
}
```

## 🎓 Educational Value

### Learning Benefits
- **Visual Understanding**: See the actual collision process
- **Timing Awareness**: Understand reaction sequences
- **Energy Release**: Explosion visualizes energy scale
- **Product Formation**: See particles emerge from collision
- **Comparison**: Different reactions have different patterns

### Teaching Applications
- Nuclear physics courses
- Science demonstrations
- Interactive exhibits
- Online education platforms
- STEM workshops

---

**Version**: 1.0.0  
**Date**: 2025-10-10  
**Status**: Production Ready  
**Dependencies**: @react-spring/three, @react-three/drei, three
