import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import ReactionMenu from '@/components/ReactionMenu';

describe('ReactionMenu', () => {
  const mockReactions = [
    { id: 'reaction-1', name: 'Reaction One', category: 'fusion' },
    { id: 'reaction-2', name: 'Reaction Two', category: 'fission' },
    { id: 'reaction-3', name: 'Reaction Three', category: 'decay' },
  ];

  it('should cycle through options with arrow keys', () => {
    const onSelect = jest.fn();
    render(
      <ReactionMenu
        reactions={mockReactions}
        selectedId="reaction-1"
        onSelect={onSelect}
      />
    );

    const menu = screen.getByRole('menu');
    menu.focus();

    // Arrow down should move to next item
    fireEvent.keyDown(menu, { key: 'ArrowDown' });
    fireEvent.keyDown(menu, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledWith('reaction-2');
  });

  it('should select on Enter key', () => {
    const onSelect = jest.fn();
    render(
      <ReactionMenu
        reactions={mockReactions}
        selectedId="reaction-1"
        onSelect={onSelect}
      />
    );

    const menu = screen.getByRole('menu');
    const secondItem = screen.getByText('Reaction Two');

    secondItem.focus();
    fireEvent.keyDown(secondItem, { key: 'Enter' });

    expect(onSelect).toHaveBeenCalledWith('reaction-2');
  });

  it('should highlight selected reaction', () => {
    render(
      <ReactionMenu
        reactions={mockReactions}
        selectedId="reaction-2"
        onSelect={jest.fn()}
      />
    );

    const selectedItem = screen.getByText('Reaction Two');
    expect(selectedItem).toHaveAttribute('aria-current', 'true');
  });
});
