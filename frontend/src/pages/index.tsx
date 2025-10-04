import React, { useState, useEffect } from 'react';
import Head from 'next/head';
import ReactionMenu from '@/components/ReactionMenu';
import ReactionViewer from '@/components/ReactionViewer';
import ReactionVisualization from '@/components/ReactionVisualization';
import LoadingIndicator from '@/components/LoadingIndicator';
import { apiClient } from '@/services/api';
import type { Reaction, ReactionSummary } from '@/lib/types';

// Embedded default reaction for offline support
const DEFAULT_REACTION: Reaction = {
  id: 'u235-fission',
  name: 'U-235 Thermal Fission',
  category: 'fission',
  reactants: ['U-235', 'n'],
  products: ['Ba-141', 'Kr-92', '3n'],
  explanation:
    'Uranium-235 absorbs a thermal neutron and undergoes fission into lighter nuclei. ' +
    'This is one of many possible fission pathways, releasing multiple neutrons that ' +
    'can sustain a chain reaction.',
  energyDescriptor: 'Extremely high energy release',
  qValueMeV: 200.0,
  sourceReference: 'IAEA Nuclear Data Services',
};

export default function Home() {
  const [reactions, setReactions] = useState<ReactionSummary[]>([]);
  const [currentReaction, setCurrentReaction] = useState<Reaction>(DEFAULT_REACTION);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load reactions list on mount
  useEffect(() => {
    loadReactions();
  }, []);

  const loadReactions = async () => {
    try {
      const reactionList = await apiClient.listReactions();
      setReactions(reactionList);
    } catch (err) {
      console.error('Failed to load reactions:', err);
      // Offline mode: use embedded data
      setReactions([
        {
          id: DEFAULT_REACTION.id,
          name: DEFAULT_REACTION.name,
          category: DEFAULT_REACTION.category,
        },
      ]);
    }
  };

  const handleSelectReaction = async (id: string) => {
    // If already selected, do nothing
    if (id === currentReaction.id) return;

    setLoading(true);
    setError(null);

    const startTime = Date.now();

    try {
      const reaction = await apiClient.getReaction(id);
      setCurrentReaction(reaction);

      // Ensure loading indicator shows for at least brief moment if fast
      const elapsed = Date.now() - startTime;
      if (elapsed < 300) {
        await new Promise((resolve) => setTimeout(resolve, 300 - elapsed));
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Failed to load reaction. Please check your connection.'
      );
      // Keep previous reaction visible
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>Nuclear Reaction Simulator</title>
        <meta name="description" content="Explore nuclear reactions interactively" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <main className="main-container">
        <div className="header">
          <h1 className="site-title">Nuclear Reaction Simulator</h1>
          <ReactionMenu
            reactions={reactions}
            selectedId={currentReaction.id}
            onSelect={handleSelectReaction}
          />
        </div>

        {loading && <LoadingIndicator loading={true} />}

        {error && (
          <div className="error-banner" role="alert">
            <strong>Error:</strong> {error}
          </div>
        )}

        {!loading && (
          <>
            <ReactionVisualization reaction={currentReaction} />
            <ReactionViewer reaction={currentReaction} />
          </>
        )}
      </main>

      <style jsx>{`
        .main-container {
          min-height: 100vh;
          padding: 2rem;
          background: #ffffff;
        }
        .header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          max-width: 1200px;
          margin: 0 auto 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        .site-title {
          font-size: 1.75rem;
          font-weight: bold;
          color: #1f2937;
        }
        .error-banner {
          max-width: 800px;
          margin: 0 auto 1rem;
          padding: 1rem 1.5rem;
          background: #fef2f2;
          border: 1px solid #fca5a5;
          border-radius: 0.5rem;
          color: #991b1b;
        }
        .error-banner strong {
          font-weight: 600;
        }
        @media (max-width: 768px) {
          .header {
            flex-direction: column;
            align-items: stretch;
          }
          .site-title {
            text-align: center;
          }
        }
      `}</style>

      <style jsx global>{`
        * {
          box-sizing: border-box;
          padding: 0;
          margin: 0;
        }
        html,
        body {
          max-width: 100vw;
          overflow-x: hidden;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue',
            Arial, sans-serif;
        }
      `}</style>
    </>
  );
}
