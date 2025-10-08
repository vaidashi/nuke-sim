import React, { useState } from 'react';
import type { Reaction } from '@/lib/types';
import ReactionVisualization from './ReactionVisualization';
import dynamic from 'next/dynamic';

// Dynamically import 3D component (client-side only, no SSR)
const Reaction3DVisualization = dynamic(
    () => import('./Reaction3DVisualization'),
    { ssr: false, loading: () => <div className="loading-3d">Loading 3D view...</div> }
);

interface VisualizationToggleProps {
    reaction: Reaction;
}

const VisualizationToggle: React.FC<VisualizationToggleProps> = ({ reaction }) => {
    const [is3D, setIs3D] = useState(false);

    return (
        <div className="visualization-toggle-container">
            <div className="toggle-controls">
                <button
                    className={`toggle-btn ${!is3D ? 'active' : ''}`}
                    onClick={() => setIs3D(false)}
                    aria-pressed={!is3D}
                >
                    <span className="icon">📊</span>
                    <span>2D View</span>
                </button>
                <button
                    className={`toggle-btn ${is3D ? 'active' : ''}`}
                    onClick={() => setIs3D(true)}
                    aria-pressed={is3D}
                >
                    <span className="icon">🎮</span>
                    <span>3D Interactive</span>
                </button>
            </div>

            <div className="visualization-content">
                {is3D ? (
                    <Reaction3DVisualization reaction={reaction} />
                ) : (
                    <ReactionVisualization reaction={reaction} />
                )}
            </div>

            <style jsx>{`
        .visualization-toggle-container {
          margin: 2rem 0;
        }
        .toggle-controls {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        .toggle-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          border: 2px solid #e5e7eb;
          background: white;
          border-radius: 0.5rem;
          font-size: 1rem;
          font-weight: 600;
          color: #6b7280;
          cursor: pointer;
          transition: all 0.2s;
        }
        .toggle-btn:hover {
          border-color: #667eea;
          color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
        }
        .toggle-btn.active {
          border-color: #667eea;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.4);
        }
        .toggle-btn .icon {
          font-size: 1.25rem;
        }
        .visualization-content {
          animation: fadeIn 0.3s ease-in;
        }
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        :global(.loading-3d) {
          padding: 3rem;
          text-align: center;
          color: #6b7280;
          font-size: 1.125rem;
        }
        @media (max-width: 768px) {
          .toggle-controls {
            flex-direction: column;
          }
          .toggle-btn {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
        </div>
    );
};

export default VisualizationToggle;
