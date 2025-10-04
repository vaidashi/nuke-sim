import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ReactionVisualization from '@/components/ReactionVisualization';
import type { Reaction } from '@/lib/types';

describe('ReactionVisualization', () => {
  const mockReaction: Reaction = {
    id: 'dt-fusion',
    name: 'Deuterium-Tritium Fusion',
    category: 'fusion',
    reactants: ['D', 'T'],
    products: ['He-4', 'n'],
    explanation: 'Test fusion reaction',
    energyDescriptor: 'High energy',
    qValueMeV: 17.6,
    sourceReference: 'Test source',
  };

  it('should render initial and final state labels', () => {
    render(<ReactionVisualization reaction={mockReaction} />);
    
    expect(screen.getByText('Initial State')).toBeInTheDocument();
    expect(screen.getByText('Final State')).toBeInTheDocument();
  });

  it('should render reactant particles', () => {
    render(<ReactionVisualization reaction={mockReaction} />);
    
    expect(screen.getByText('D')).toBeInTheDocument();
    expect(screen.getByText('T')).toBeInTheDocument();
  });

  it('should render product particles', () => {
    render(<ReactionVisualization reaction={mockReaction} />);
    
    expect(screen.getByText('He')).toBeInTheDocument();
    expect(screen.getByText('4')).toBeInTheDocument();
    expect(screen.getByText('n')).toBeInTheDocument();
  });

  it('should display energy value when qValueMeV is provided', () => {
    render(<ReactionVisualization reaction={mockReaction} />);
    
    expect(screen.getByText('+17.6 MeV')).toBeInTheDocument();
  });

  it('should display energy descriptor when qValueMeV is null', () => {
    const reactionWithoutQ: Reaction = {
      ...mockReaction,
      qValueMeV: null,
    };
    
    render(<ReactionVisualization reaction={reactionWithoutQ} />);
    
    expect(screen.getByText('High energy')).toBeInTheDocument();
  });

  it('should render particle legend', () => {
    render(<ReactionVisualization reaction={mockReaction} />);
    
    expect(screen.getByText('Particle Types')).toBeInTheDocument();
    expect(screen.getByText('Nuclei')).toBeInTheDocument();
    expect(screen.getByText('Neutron')).toBeInTheDocument();
    expect(screen.getByText('Proton')).toBeInTheDocument();
  });

  it('should parse complex particle notation with mass numbers', () => {
    const fissionReaction: Reaction = {
      id: 'u235-fission',
      name: 'U-235 Fission',
      category: 'fission',
      reactants: ['U-235', 'n'],
      products: ['Ba-141', 'Kr-92', '3n'],
      explanation: 'Fission reaction',
      energyDescriptor: 'Extremely high',
      qValueMeV: 200.0,
      sourceReference: 'Test',
    };
    
    render(<ReactionVisualization reaction={fissionReaction} />);
    
    expect(screen.getByText('U')).toBeInTheDocument();
    expect(screen.getByText('235')).toBeInTheDocument();
    expect(screen.getByText('Ba')).toBeInTheDocument();
    expect(screen.getByText('141')).toBeInTheDocument();
  });
});
