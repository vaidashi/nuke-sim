import React from 'react';
import { render, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from '@/pages/index';

// Mock the API client
jest.mock('@/services/api', () => ({
  apiClient: {
    listReactions: jest.fn(),
    getReaction: jest.fn(),
  },
}));

describe('Offline Embedding', () => {
  it('should render default reaction even without API', async () => {
    const { apiClient } = require('@/services/api');
    apiClient.listReactions.mockRejectedValue(new Error('Network error'));

    const { getByText } = render(<Home />);

    // Default U-235 Fission reaction should be visible
    await waitFor(() => {
      expect(getByText('U-235 Thermal Fission')).toBeInTheDocument();
    });
  });

  it('should embed default reaction data in page', () => {
    const { getByText } = render(<Home />);

    // Check that reactants are visible immediately (embedded)
    expect(getByText(/U-235/)).toBeInTheDocument();
  });
});
