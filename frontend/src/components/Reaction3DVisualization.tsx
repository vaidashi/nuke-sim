'use client';

import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Sphere, Box } from '@react-three/drei';
import type { Reaction } from '@/lib/types';
import * as THREE from 'three';

interface Reaction3DVisualizationProps {
    reaction: Reaction;
}

// Particle component that renders as a 3D sphere
interface ParticleProps {
    position: [number, number, number];
    color: string;
    label: string;
    mass?: string;
    animate?: boolean;
}

function Particle({ position, color, label, mass, animate = false }: ParticleProps) {
    const meshRef = useRef<THREE.Mesh>(null);
    const glowRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;

        // Gentle floating animation
        if (animate) {
            meshRef.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + position[0]) * 0.1;
        }

        // Rotation
        meshRef.current.rotation.y += 0.01;

        // Glow pulse
        if (glowRef.current) {
            const scale = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.1;
            glowRef.current.scale.set(scale, scale, scale);
        }
    });

    return (
        <group position={position}>
            {/* Outer glow */}
            <Sphere ref={glowRef} args={[0.35, 16, 16]}>
                <meshBasicMaterial color={color} transparent opacity={0.3} />
            </Sphere>

            {/* Main particle */}
            <Sphere ref={meshRef} args={[0.25, 32, 32]}>
                <meshStandardMaterial
                    color={color}
                    emissive={color}
                    emissiveIntensity={0.3}
                    metalness={0.5}
                    roughness={0.2}
                />
            </Sphere>

            {/* Label */}
            <Text
                position={[0, 0.5, 0]}
                fontSize={0.2}
                color="white"
                anchorX="center"
                anchorY="middle"
                outlineWidth={0.02}
                outlineColor="#000000"
            >
                {label}
            </Text>

            {/* Mass number */}
            {mass && (
                <Text
                    position={[0, 0.7, 0]}
                    fontSize={0.15}
                    color="#aaaaaa"
                    anchorX="center"
                    anchorY="middle"
                    outlineWidth={0.01}
                    outlineColor="#000000"
                >
                    {mass}
                </Text>
            )}
        </group>
    );
}

// Energy burst effect at the center
function EnergyBurst({ intensity = 1 }: { intensity?: number }) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (!meshRef.current) return;

        const scale = 0.5 + Math.sin(state.clock.elapsedTime * 3) * 0.3;
        meshRef.current.scale.set(scale, scale, scale);
        meshRef.current.rotation.x += 0.02;
        meshRef.current.rotation.y += 0.03;
    });

    return (
        <Box ref={meshRef} args={[0.3, 0.3, 0.3]}>
            <meshStandardMaterial
                color="#ff9500"
                emissive="#ff9500"
                emissiveIntensity={intensity}
                transparent
                opacity={0.7}
            />
        </Box>
    );
}

// Reaction arrow
function ReactionArrow() {
    return (
        <group>
            {/* Arrow shaft */}
            <Box args={[2, 0.05, 0.05]} position={[0, 0, 0]}>
                <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
            </Box>

            {/* Arrow head */}
            <mesh position={[1.2, 0, 0]} rotation={[0, 0, -Math.PI / 2]}>
                <coneGeometry args={[0.15, 0.3, 8]} />
                <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
            </mesh>
        </group>
    );
}

// Main scene
function ReactionScene({ reaction }: { reaction: Reaction }) {
    // Parse particles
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

    // Position particles
    const reactantParticles = useMemo(() => {
        return reaction.reactants.map((r, i) => {
            const parsed = parseParticle(r);
            const y = (i - (reaction.reactants.length - 1) / 2) * 0.8;
            return {
                ...parsed,
                position: [-3, y, 0] as [number, number, number],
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
                position: [3, y, 0] as [number, number, number],
                color: getParticleColor(parsed.element),
            };
        });
    }, [reaction.products]);

    const energyIntensity = reaction.qValueMeV ? Math.min(reaction.qValueMeV / 50, 3) : 1;

    return (
        <>
            {/* Lighting */}
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color="#4169e1" />

            {/* Reactants */}
            {reactantParticles.map((particle, i) => (
                <Particle
                    key={`reactant-${i}`}
                    position={particle.position}
                    color={particle.color}
                    label={particle.element}
                    mass={particle.mass}
                    animate={true}
                />
            ))}

            {/* Reaction arrow */}
            <ReactionArrow />

            {/* Energy burst */}
            <EnergyBurst intensity={energyIntensity} />

            {/* Products */}
            {productParticles.map((particle, i) => (
                <Particle
                    key={`product-${i}`}
                    position={particle.position}
                    color={particle.color}
                    label={particle.element}
                    mass={particle.mass}
                    animate={true}
                />
            ))}

            {/* Energy label */}
            <Text
                position={[0, -1.5, 0]}
                fontSize={0.25}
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

            {/* Camera controls */}
            <OrbitControls
                enableZoom={true}
                enablePan={true}
                minDistance={3}
                maxDistance={15}
                autoRotate={true}
                autoRotateSpeed={0.5}
            />
        </>
    );
}

const Reaction3DVisualization: React.FC<Reaction3DVisualizationProps> = ({ reaction }) => {
    return (
        <div className="reaction-3d-container">
            <div className="canvas-wrapper">
                <Canvas
                    camera={{ position: [0, 0, 8], fov: 50 }}
                    style={{ background: 'linear-gradient(135deg, #1e1b4b 0%, #312e81 100%)' }}
                >
                    <ReactionScene reaction={reaction} />
                </Canvas>
            </div>

            <div className="controls-hint">
                <p>🖱️ <strong>Click and drag</strong> to rotate • <strong>Scroll</strong> to zoom • <strong>Right-click</strong> to pan</p>
            </div>

            <style jsx>{`
        .reaction-3d-container {
          margin: 2rem 0;
          border-radius: 1rem;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
        }
        .canvas-wrapper {
          width: 100%;
          height: 500px;
          position: relative;
        }
        .controls-hint {
          background: rgba(30, 27, 75, 0.9);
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
            height: 400px;
          }
          .controls-hint p {
            font-size: 0.75rem;
          }
        }
      `}</style>
        </div>
    );
};

export default Reaction3DVisualization;
