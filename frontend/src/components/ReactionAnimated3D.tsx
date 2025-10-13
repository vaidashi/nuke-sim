'use client';

import React, { useRef, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Box, Trail, Sparkles } from '@react-three/drei';
import { useSpring, animated, config } from '@react-spring/three';
import type { Reaction } from '@/lib/types';
import * as THREE from 'three';

interface ReactionAnimated3DProps {
    reaction: Reaction;
}

// Animated particle that moves from reactant position to collision point
interface AnimatedParticleProps {
    startPosition: [number, number, number];
    endPosition: [number, number, number];
    color: string;
    label: string;
    mass?: string;
    delay: number;
    isReactant: boolean;
}

function AnimatedParticle({
    startPosition,
    endPosition,
    color,
    label,
    mass,
    delay,
    isReactant,
}: AnimatedParticleProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const [hasCollided, setHasCollided] = useState(false);

    // Animate particle movement
    const { position } = useSpring({
        from: { position: startPosition },
        to: async (next) => {
            // Pause at start
            await new Promise((resolve) => setTimeout(resolve, delay));
            // Move to collision point
            await next({ position: isReactant ? [0, startPosition[1], 0] : endPosition });
            if (isReactant) {
                setHasCollided(true);
            }
        },
        config: config.slow,
    });

    // Scale animation on collision
    const { scale } = useSpring({
        scale: hasCollided ? [0, 0, 0] : [1, 1, 1],
        config: config.wobbly,
    });

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.y += 0.02;
        meshRef.current.rotation.x += 0.01;
    });

    return (
        <animated.group position={position as any} scale={scale as any}>
            {/* Trail effect for moving particles */}
            <Trail
                width={2}
                length={8}
                color={color}
                attenuation={(t) => t * t}
            >
                <Sphere ref={meshRef} args={[0.25, 32, 32]}>
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={0.5}
                        metalness={0.6}
                        roughness={0.2}
                    />
                </Sphere>
            </Trail>

            {/* Glow effect */}
            <Sphere args={[0.35, 16, 16]}>
                <meshBasicMaterial color={color} transparent opacity={0.2} />
            </Sphere>

            {/* Label */}
            <Text
                position={[0, 0.6, 0]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
            >
                {label}
            </Text>

            {mass && (
                <Text
                    position={[0, 0.8, 0]}
                    fontSize={0.15}
                    color="#aaaaaa"
                    anchorX="center"
                    anchorY="middle"
                >
                    {mass}
                </Text>
            )}
        </animated.group>
    );
}

// Product particle that emerges from collision
interface ProductParticleProps {
    position: [number, number, number];
    color: string;
    label: string;
    mass?: string;
    delay: number;
    direction: [number, number, number];
}

function ProductParticle({
    position,
    color,
    label,
    mass,
    delay,
    direction,
}: ProductParticleProps) {
    const meshRef = useRef<THREE.Mesh>(null);

    // Animate product emergence
    const { scale, productPosition } = useSpring({
        from: { scale: [0, 0, 0], productPosition: [0, position[1], 0] },
        to: async (next) => {
            await new Promise((resolve) => setTimeout(resolve, delay));
            await next({ scale: [1.2, 1.2, 1.2], productPosition: [0, position[1], 0] });
            await next({ scale: [1, 1, 1], productPosition: position });
        },
        config: config.wobbly,
    });

    useFrame((state) => {
        if (!meshRef.current) return;
        meshRef.current.rotation.y += 0.02;

        // Subtle oscillation
        meshRef.current.position.x += Math.sin(state.clock.elapsedTime * 2) * 0.001;
    });

    return (
        <animated.group position={productPosition as any} scale={scale as any}>
            {/* Trail effect */}
            <Trail
                width={2}
                length={6}
                color={color}
                attenuation={(t) => t * t}
            >
                <Sphere ref={meshRef} args={[0.25, 32, 32]}>
                    <meshStandardMaterial
                        color={color}
                        emissive={color}
                        emissiveIntensity={0.6}
                        metalness={0.6}
                        roughness={0.2}
                    />
                </Sphere>
            </Trail>

            {/* Glow */}
            <Sphere args={[0.35, 16, 16]}>
                <meshBasicMaterial color={color} transparent opacity={0.2} />
            </Sphere>

            {/* Label */}
            <Text
                position={[0, 0.6, 0]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
            >
                {label}
            </Text>

            {mass && (
                <Text
                    position={[0, 0.8, 0]}
                    fontSize={0.15}
                    color="#aaaaaa"
                    anchorX="center"
                    anchorY="middle"
                >
                    {mass}
                </Text>
            )}
        </animated.group>
    );
}

// Collision explosion effect
function CollisionExplosion({ delay }: { delay: number }) {
    const [visible, setVisible] = useState(false);
    const meshRef = useRef<THREE.Mesh>(null);

    const { scale, opacity } = useSpring({
        from: { scale: [0, 0, 0], opacity: 0 },
        to: async (next) => {
            await new Promise((resolve) => setTimeout(resolve, delay));
            setVisible(true);
            await next({ scale: [2, 2, 2], opacity: 1 });
            await next({ scale: [4, 4, 4], opacity: 0 });
        },
        config: { tension: 200, friction: 20 },
    });

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.1;
            meshRef.current.rotation.y += 0.15;
            meshRef.current.rotation.z += 0.08;
        }
    });

    if (!visible) return null;

    return (
        <>
            {/* Explosion sphere */}
            <animated.mesh ref={meshRef} scale={scale as any}>
                <sphereGeometry args={[0.5, 16, 16]} />
                <animated.meshBasicMaterial
                    color="#ff6600"
                    transparent
                    opacity={opacity}
                />
            </animated.mesh>

            {/* Sparkles */}
            <Sparkles
                count={50}
                scale={3}
                size={2}
                speed={2}
                opacity={0.8}
                color="#ff9500"
            />

            {/* Light flash */}
            <pointLight position={[0, 0, 0]} intensity={5} color="#ff9500" distance={5} />
        </>
    );
}

// Main animated scene
function AnimatedReactionScene({ reaction }: { reaction: Reaction }) {
    const parseParticle = (particle: string) => {
        const match = particle.match(/^(\d*)([A-Za-z]+)-?(\d+)?/);
        if (match) {
            const count = match[1] ? parseInt(match[1]) : 1;
            return {
                count,
                element: match[2],
                mass: match[3] || '',
                label: particle,
            };
        }
        return {
            count: 1,
            element: particle,
            mass: '',
            label: particle,
        };
    };

    const getParticleColor = (element: string): string => {
        const el = element.toLowerCase();
        if (el.includes('neutron') || el === 'n') return '#3b82f6';
        if (el.includes('proton') || el === 'p') return '#ef4444';
        if (el.includes('electron') || el.includes('e−') || el.includes('e+')) return '#10b981';
        if (el.includes('photon') || el.includes('gamma') || el === 'γ') return '#f59e0b';
        if (el.includes('neutrino') || el.includes('ν')) return '#8b5cf6';
        if (el.includes('alpha') || el === 'α') return '#ec4899';
        return '#6366f1';
    };

    const reactantParticles = useMemo(() => {
        return reaction.reactants.map((r, i) => {
            const parsed = parseParticle(r);
            const y = (i - (reaction.reactants.length - 1) / 2) * 0.8;
            return {
                ...parsed,
                startPosition: [-5, y, 0] as [number, number, number],
                endPosition: [0, y, 0] as [number, number, number],
                color: getParticleColor(parsed.element),
            };
        });
    }, [reaction.reactants]);

    const productParticles = useMemo(() => {
        return reaction.products.map((p, i) => {
            const parsed = parseParticle(p);
            const y = (i - (reaction.products.length - 1) / 2) * 0.8;
            return {
                ...parsed,
                position: [4, y, 0] as [number, number, number],
                direction: [1, 0, 0] as [number, number, number],
                color: getParticleColor(parsed.element),
            };
        });
    }, [reaction.products]);

    const collisionDelay = 1000 + reactantParticles.length * 500;
    const explosionDelay = collisionDelay;
    const productDelay = collisionDelay + 500;

    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.4} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4169e1" />
            <spotLight position={[0, 5, 5]} angle={0.5} intensity={1} color="#ffffff" />

            {/* Animated reactants */}
            {reactantParticles.map((particle, i) => (
                <AnimatedParticle
                    key={`reactant-${i}`}
                    startPosition={particle.startPosition}
                    endPosition={particle.endPosition}
                    color={particle.color}
                    label={particle.element}
                    mass={particle.mass}
                    delay={i * 500}
                    isReactant={true}
                />
            ))}

            {/* Collision explosion */}
            <CollisionExplosion delay={explosionDelay} />

            {/* Animated products */}
            {productParticles.map((particle, i) => (
                <ProductParticle
                    key={`product-${i}`}
                    position={particle.position}
                    color={particle.color}
                    label={particle.element}
                    mass={particle.mass}
                    delay={productDelay + i * 200}
                    direction={particle.direction}
                />
            ))}

            {/* Energy label */}
            <Text
                position={[0, -2, 0]}
                fontSize={0.3}
                color="#f59e0b"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
                fontWeight="bold"
            >
                {reaction.qValueMeV !== undefined && reaction.qValueMeV !== null
                    ? `+${reaction.qValueMeV.toFixed(1)} MeV`
                    : reaction.energyDescriptor}
            </Text>

            {/* Stage labels */}
            <Text
                position={[-5, -2.5, 0]}
                fontSize={0.2}
                color="#94a3b8"
                anchorX="center"
            >
                Reactants
            </Text>
            <Text
                position={[4, -2.5, 0]}
                fontSize={0.2}
                color="#94a3b8"
                anchorX="center"
            >
                Products
            </Text>

            {/* Camera controls */}
            <OrbitControls
                enableZoom={true}
                enablePan={true}
                minDistance={5}
                maxDistance={20}
                autoRotate={false}
                enableDamping={true}
                dampingFactor={0.05}
            />
        </>
    );
}

const ReactionAnimated3D: React.FC<ReactionAnimated3DProps> = ({ reaction }) => {
    const [key, setKey] = useState(0);

    // Reset animation when reaction changes
    React.useEffect(() => {
        setKey((prev) => prev + 1);
    }, [reaction.id]);

    return (
        <div className="reaction-animated-3d-container">
            <div className="canvas-wrapper">
                <Canvas
                    key={key}
                    camera={{ position: [0, 0, 12], fov: 50 }}
                    style={{ background: 'linear-gradient(135deg, #0f0a1e 0%, #1e1b4b 100%)' }}
                >
                    <AnimatedReactionScene reaction={reaction} />
                </Canvas>
            </div>

            <div className="animation-controls">
                <button
                    onClick={() => setKey((prev) => prev + 1)}
                    className="replay-btn"
                >
                    🔄 Replay Animation
                </button>
            </div>

            <div className="controls-hint">
                <p>
                    <strong>🎬 Animation:</strong> Watch particles collide and transform! •{' '}
                    <strong>🖱️ Drag</strong> to rotate • <strong>Scroll</strong> to zoom
                </p>
            </div>

            <style jsx>{`
        .reaction-animated-3d-container {
          margin: 2rem 0;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4);
        }
        .canvas-wrapper {
          width: 100%;
          height: 600px;
          position: relative;
        }
        .animation-controls {
          background: rgba(15, 10, 30, 0.95);
          padding: 1rem;
          text-align: center;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
        }
        .replay-btn {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          border: none;
          padding: 0.75rem 2rem;
          border-radius: 2rem;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s;
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
        }
        .replay-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(102, 126, 234, 0.6);
        }
        .replay-btn:active {
          transform: translateY(0);
        }
        .controls-hint {
          background: rgba(15, 10, 30, 0.9);
          padding: 1rem;
          text-align: center;
        }
        .controls-hint p {
          margin: 0;
          color: #e5e7eb;
          font-size: 0.875rem;
        }
        .controls-hint strong {
          color: #60a5fa;
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .canvas-wrapper {
            height: 450px;
          }
          .controls-hint p {
            font-size: 0.75rem;
          }
          .replay-btn {
            padding: 0.625rem 1.5rem;
            font-size: 0.875rem;
          }
        }
      `}</style>
        </div>
    );
};

export default ReactionAnimated3D;
