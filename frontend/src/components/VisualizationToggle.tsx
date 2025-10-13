import React, { useState } from 'react';
import type { Reaction } from '@/lib/types';
import ReactionVisualization from './ReactionVisualization';
import dynamic from 'next/dynamic';

// Dynamically import 3D components (client-side only, no SSR)
const Reaction3DVisualization = dynamic(
  () => import('./Reaction3DVisualization'),
  { ssr: false, loading: () => <div className="loading-3d">Loading 3D view...</div> }
);

const ReactionAnimated3D = dynamic(
  () => import('./ReactionAnimated3D'),
  { ssr: false, loading: () => <div className="loading-3d">Loading animated 3D...</div> }
); interface VisualizationToggleProps {
  reaction: Reaction;
}

const VisualizationToggle: React.FC<VisualizationToggleProps> = ({ reaction }) => {
  const [viewMode, setViewMode] = useState<'2d' | '3d' | 'animated'>('2d');

  return (
    <div className="visualization-toggle-container">
      <div className="toggle-controls">
        <button
          className={`toggle-btn ${viewMode === '2d' ? 'active' : ''}`}
          onClick={() => setViewMode('2d')}
          aria-pressed={viewMode === '2d'}
        >
          <span className="icon">📊</span>
          <span>2D View</span>
        </button>
        <button
          className={`toggle-btn ${viewMode === '3d' ? 'active' : ''}`}
          onClick={() => setViewMode('3d')}
          aria-pressed={viewMode === '3d'}
        >
          <span className="icon">🎮</span>
          <span>3D Interactive</span>
        </button>
        <button
          className={`toggle-btn ${viewMode === 'animated' ? 'active' : ''}`}
          onClick={() => setViewMode('animated')}
          aria-pressed={viewMode === 'animated'}
        >
          <span className="icon">🎬</span>
          <span>Animated 3D</span>
        </button>
      </div>

      <div className="visualization-content">
        {viewMode === '2d' && <ReactionVisualization reaction={reaction} />}
        {viewMode === '3d' && <Reaction3DVisualization reaction={reaction} />}
        {viewMode === 'animated' && <ReactionAnimated3D reaction={reaction} />}
      </div>            <style jsx>{`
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
