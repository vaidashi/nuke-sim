import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import ReactionViewer from '@/components/ReactionViewer';

describe('ReactionViewer', () => {
  const mockReaction = {
    id: 'u235-fission',
    name: 'U-235 Thermal Fission',
    category: 'fission',
    reactants: ['U-235', 'n'],
    products: ['Ba-141', 'Kr-92', '3n'],
    explanation: 'Thermal neutron induced fission of U-235',
    energyDescriptor: 'High energy release',
    qValueMeV: 200.0,
    sourceReference: 'IAEA Nuclear Data',
  };

  it('should render reaction name', () => {
    render(<ReactionViewer reaction={mockReaction} />);

    expect(screen.getByText('U-235 Thermal Fission')).toBeInTheDocument();
  });

  it('should render reactants and products', () => {
    render(<ReactionViewer reaction={mockReaction} />);

    expect(screen.getByText(/U-235/)).toBeInTheDocument();
    expect(screen.getByText(/Ba-141/)).toBeInTheDocument();
  });

  it('should render explanation', () => {
    render(<ReactionViewer reaction={mockReaction} />);

    expect(screen.getByText(/Thermal neutron induced fission/)).toBeInTheDocument();
  });

  it('should display Q-value when present', () => {
    render(<ReactionViewer reaction={mockReaction} />);

    expect(screen.getByText(/200\.0.*MeV/)).toBeInTheDocument();
  });

  it('should display energy descriptor when Q-value absent', () => {
    const reactionWithoutQ = { ...mockReaction, qValueMeV: undefined };
    render(<ReactionViewer reaction={reactionWithoutQ} />);

    expect(screen.getByText(/High energy release/)).toBeInTheDocument();
  });
});
