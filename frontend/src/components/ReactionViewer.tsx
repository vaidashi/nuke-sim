import React from 'react';
import type { Reaction } from '@/lib/types';

interface ReactionViewerProps {
  reaction: Reaction;
}

const ReactionViewer: React.FC<ReactionViewerProps> = ({ reaction }) => {
  const displayEnergy = () => {
    if (reaction.qValueMeV !== undefined && reaction.qValueMeV !== null) {
      return `${reaction.qValueMeV.toFixed(1)} MeV`;
    }
    return reaction.energyDescriptor;
  };

  return (
    <div className="reaction-viewer">
      <h1 className="reaction-title">{reaction.name}</h1>

      <div className="reaction-category">
        <span className="label">Category:</span>
        <span className="value">{reaction.category}</span>
      </div>

      <div className="reaction-equation">
        <div className="reactants">
          <h2>Reactants</h2>
          <ul>
            {reaction.reactants.map((r, i) => (
              <li key={i}>{r}</li>
            ))}
          </ul>
        </div>

        <div className="arrow">→</div>

        <div className="products">
          <h2>Products</h2>
          <ul>
            {reaction.products.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="reaction-energy">
        <span className="label">Energy:</span>
        <span className="value">{displayEnergy()}</span>
      </div>

      <div className="reaction-explanation">
        <h2>Explanation</h2>
        <p>{reaction.explanation}</p>
      </div>

      <div className="reaction-source">
        <span className="label">Source:</span>
        <span className="value">{reaction.sourceReference}</span>
      </div>

      <style jsx>{`
        .reaction-viewer {
          max-width: 800px;
          margin: 0 auto;
          padding: 2rem;
        }
        .reaction-title {
          font-size: 2rem;
          font-weight: bold;
          margin-bottom: 1.5rem;
          color: #1f2937;
        }
        .reaction-category,
        .reaction-energy,
        .reaction-source {
          margin-bottom: 1rem;
        }
        .label {
          font-weight: 600;
          color: #6b7280;
          margin-right: 0.5rem;
        }
        .value {
          color: #1f2937;
        }
        .reaction-equation {
          display: flex;
          align-items: center;
          gap: 2rem;
          margin: 2rem 0;
          padding: 1.5rem;
          background: #f9fafb;
          border-radius: 0.5rem;
        }
        .reactants,
        .products {
          flex: 1;
        }
        .reactants h2,
        .products h2 {
          font-size: 1rem;
          font-weight: 600;
          margin-bottom: 0.5rem;
          color: #6b7280;
        }
        .reactants ul,
        .products ul {
          list-style: none;
          padding: 0;
        }
        .reactants li,
        .products li {
          padding: 0.25rem 0;
          font-family: 'Courier New', monospace;
          color: #1f2937;
        }
        .arrow {
          font-size: 2rem;
          color: #2563eb;
        }
        .reaction-explanation {
          margin: 2rem 0;
        }
        .reaction-explanation h2 {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 0.75rem;
          color: #1f2937;
        }
        .reaction-explanation p {
          line-height: 1.6;
          color: #4b5563;
        }
      `}</style>
    </div>
  );
};

export default ReactionViewer;
