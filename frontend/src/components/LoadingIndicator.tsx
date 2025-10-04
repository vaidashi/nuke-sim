import React from 'react';

interface LoadingIndicatorProps {
  loading: boolean;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ loading }) => {
  if (!loading) return null;

  return (
    <div className="loading-indicator" role="status" aria-live="polite">
      <div className="spinner"></div>
      <span>Loading reaction...</span>

      <style jsx>{`
        .loading-indicator {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          padding: 1rem;
          background: #eff6ff;
          border: 1px solid #bfdbfe;
          border-radius: 0.5rem;
          color: #1e40af;
          font-size: 0.9rem;
        }
        .spinner {
          width: 20px;
          height: 20px;
          border: 3px solid #bfdbfe;
          border-top-color: #2563eb;
          border-radius: 50%;
          animation: spin 0.8s linear infinite;
        }
        @keyframes spin {
          to {
            transform: rotate(360deg);
          }
        }
      `}</style>
    </div>
  );
};

export default LoadingIndicator;
