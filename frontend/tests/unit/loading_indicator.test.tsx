import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import LoadingIndicator from '@/components/LoadingIndicator';

describe('LoadingIndicator', () => {
  it('should display when loading is true', () => {
    render(<LoadingIndicator loading={true} />);

    expect(screen.getByRole('status')).toBeInTheDocument();
    expect(screen.getByText(/loading/i)).toBeInTheDocument();
  });

  it('should not display when loading is false', () => {
    render(<LoadingIndicator loading={false} />);

    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });

  it('should have aria-live attribute for accessibility', () => {
    render(<LoadingIndicator loading={true} />);

    const indicator = screen.getByRole('status');
    expect(indicator).toHaveAttribute('aria-live', 'polite');
  });
});
