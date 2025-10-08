import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import VisualizationToggle from '@/components/VisualizationToggle';
import type { Reaction } from '@/lib/types';

// Mock the dynamic import for 3D component
jest.mock('next/dynamic', () => ({
    __esModule: true,
    default: (loader: any, options: any) => {
        const DynamicComponent = () => <div>Mocked 3D Component</div>;
        DynamicComponent.displayName = 'DynamicComponent';
        return DynamicComponent;
    },
}));

// Mock the ReactionVisualization component
jest.mock('@/components/ReactionVisualization', () => ({
    __esModule: true,
    default: () => <div data-testid="2d-visualization">2D Visualization</div>,
}));

describe('VisualizationToggle', () => {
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

    it('should render toggle buttons', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        expect(screen.getByText('2D View')).toBeInTheDocument();
        expect(screen.getByText('3D Interactive')).toBeInTheDocument();
    });

    it('should start with 2D view active by default', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        const twoDBtn = screen.getByText('2D View').closest('button');
        const threeDBtn = screen.getByText('3D Interactive').closest('button');

        expect(twoDBtn).toHaveClass('active');
        expect(threeDBtn).not.toHaveClass('active');
    });

    it('should display 2D visualization by default', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        expect(screen.getByTestId('2d-visualization')).toBeInTheDocument();
    });

    it('should switch to 3D view when 3D button is clicked', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        const threeDBtn = screen.getByText('3D Interactive').closest('button');
        fireEvent.click(threeDBtn!);

        expect(threeDBtn).toHaveClass('active');
        expect(screen.getByText('Mocked 3D Component')).toBeInTheDocument();
    });

    it('should switch back to 2D view when 2D button is clicked', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        const twoDBtn = screen.getByText('2D View').closest('button');
        const threeDBtn = screen.getByText('3D Interactive').closest('button');

        // Switch to 3D
        fireEvent.click(threeDBtn!);
        expect(threeDBtn).toHaveClass('active');

        // Switch back to 2D
        fireEvent.click(twoDBtn!);
        expect(twoDBtn).toHaveClass('active');
        expect(screen.getByTestId('2d-visualization')).toBeInTheDocument();
    });

    it('should have proper aria-pressed attributes', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        const twoDBtn = screen.getByText('2D View').closest('button');
        const threeDBtn = screen.getByText('3D Interactive').closest('button');

        expect(twoDBtn).toHaveAttribute('aria-pressed', 'true');
        expect(threeDBtn).toHaveAttribute('aria-pressed', 'false');

        // After clicking 3D button
        fireEvent.click(threeDBtn!);

        expect(twoDBtn).toHaveAttribute('aria-pressed', 'false');
        expect(threeDBtn).toHaveAttribute('aria-pressed', 'true');
    });

    it('should render icons in toggle buttons', () => {
        render(<VisualizationToggle reaction={mockReaction} />);

        expect(screen.getByText('📊')).toBeInTheDocument();
        expect(screen.getByText('🎮')).toBeInTheDocument();
    });
});
