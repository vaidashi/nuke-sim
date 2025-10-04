import React from 'react';
import type { Reaction } from '@/lib/types';

interface ReactionVisualizationProps {
  reaction: Reaction;
}

const ReactionVisualization: React.FC<ReactionVisualizationProps> = ({ reaction }) => {
  // Parse particle notation to extract info (e.g., "U-235" -> {element: "U", mass: 235})
  const parseParticle = (particle: string) => {
    const match = particle.match(/^([A-Za-z]+)-?(\d+)?/);
    if (match) {
      return {
        element: match[1],
        mass: match[2] || '',
        label: particle,
      };
    }
    // Handle special particles
    return {
      element: particle,
      mass: '',
      label: particle,
    };
  };

  const reactantParticles = reaction.reactants.map(parseParticle);
  const productParticles = reaction.products.map(parseParticle);

  // Determine particle color based on type
  const getParticleColor = (element: string): string => {
    if (element.toLowerCase().includes('neutron')) return '#3b82f6'; // blue
    if (element.toLowerCase().includes('proton')) return '#ef4444'; // red
    if (element.toLowerCase().includes('electron')) return '#10b981'; // green
    if (element.toLowerCase().includes('photon') || element.toLowerCase().includes('gamma')) return '#f59e0b'; // amber
    if (element.toLowerCase().includes('neutrino')) return '#8b5cf6'; // purple
    if (element.toLowerCase().includes('alpha')) return '#ec4899'; // pink
    if (element.toLowerCase().includes('beta')) return '#14b8a6'; // teal
    // Nuclear isotopes
    return '#6366f1'; // indigo for nuclei
  };

  return (
    <div className="reaction-visualization">
      <div className="visualization-container">
        {/* Reactants */}
        <div className="particles-group reactants-group">
          <div className="group-label">Initial State</div>
          <div className="particles">
            {reactantParticles.map((particle, i) => (
              <div
                key={i}
                className="particle"
                style={{ backgroundColor: getParticleColor(particle.element) }}
              >
                <span className="particle-element">{particle.element}</span>
                {particle.mass && <span className="particle-mass">{particle.mass}</span>}
              </div>
            ))}
          </div>
        </div>

        {/* Reaction Arrow */}
        <div className="reaction-arrow">
          <svg width="100" height="60" viewBox="0 0 100 60">
            <defs>
              <marker
                id="arrowhead"
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
              >
                <polygon points="0 0, 10 3, 0 6" fill="#2563eb" />
              </marker>
            </defs>
            <line
              x1="10"
              y1="30"
              x2="85"
              y2="30"
              stroke="#2563eb"
              strokeWidth="3"
              markerEnd="url(#arrowhead)"
            />
            {/* Energy burst effect */}
            <circle cx="50" cy="30" r="8" fill="#f59e0b" opacity="0.6">
              <animate
                attributeName="r"
                from="5"
                to="15"
                dur="1.5s"
                repeatCount="indefinite"
              />
              <animate
                attributeName="opacity"
                from="0.8"
                to="0"
                dur="1.5s"
                repeatCount="indefinite"
              />
            </circle>
          </svg>
          <div className="energy-label">
            {reaction.qValueMeV !== undefined && reaction.qValueMeV !== null
              ? `+${reaction.qValueMeV.toFixed(1)} MeV`
              : reaction.energyDescriptor}
          </div>
        </div>

        {/* Products */}
        <div className="particles-group products-group">
          <div className="group-label">Final State</div>
          <div className="particles">
            {productParticles.map((particle, i) => (
              <div
                key={i}
                className="particle"
                style={{ backgroundColor: getParticleColor(particle.element) }}
              >
                <span className="particle-element">{particle.element}</span>
                {particle.mass && <span className="particle-mass">{particle.mass}</span>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="legend">
        <div className="legend-title">Particle Types</div>
        <div className="legend-items">
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#6366f1' }}></div>
            <span>Nuclei</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#3b82f6' }}></div>
            <span>Neutron</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#ef4444' }}></div>
            <span>Proton</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#10b981' }}></div>
            <span>Electron</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ backgroundColor: '#f59e0b' }}></div>
            <span>Gamma/Photon</span>
          </div>
        </div>
      </div>

      <style jsx>{`
        .reaction-visualization {
          padding: 2rem;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 1rem;
          margin: 2rem 0;
        }
        .visualization-container {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          padding: 2rem;
          background: rgba(255, 255, 255, 0.95);
          border-radius: 0.75rem;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        }
        .particles-group {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 1rem;
        }
        .group-label {
          font-size: 0.875rem;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .particles {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
          min-width: 120px;
        }
        .particle {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.25rem;
          padding: 0.75rem 1rem;
          border-radius: 2rem;
          color: white;
          font-weight: 600;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
          transition: transform 0.2s;
          animation: particleFloat 3s ease-in-out infinite;
        }
        .particle:hover {
          transform: scale(1.05);
        }
        .particle:nth-child(2) {
          animation-delay: 0.5s;
        }
        .particle:nth-child(3) {
          animation-delay: 1s;
        }
        @keyframes particleFloat {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-5px);
          }
        }
        .particle-element {
          font-size: 1rem;
        }
        .particle-mass {
          font-size: 0.75rem;
          opacity: 0.9;
        }
        .reaction-arrow {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 0.5rem;
          margin: 0 1rem;
        }
        .energy-label {
          font-size: 0.875rem;
          font-weight: 700;
          color: #f59e0b;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .legend {
          margin-top: 1.5rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.9);
          border-radius: 0.5rem;
        }
        .legend-title {
          font-size: 0.875rem;
          font-weight: 600;
          color: #4b5563;
          margin-bottom: 0.75rem;
        }
        .legend-items {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .legend-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .legend-color {
          width: 1rem;
          height: 1rem;
          border-radius: 0.25rem;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }
        .legend-item span {
          font-size: 0.75rem;
          color: #6b7280;
        }
        
        @media (max-width: 768px) {
          .visualization-container {
            flex-direction: column;
            gap: 2rem;
          }
          .reaction-arrow svg {
            transform: rotate(90deg);
          }
          .particles {
            min-width: auto;
          }
        }
      `}</style>
    </div>
  );
};

export default ReactionVisualization;
