import React, { useState, useRef, useEffect } from 'react';
import type { ReactionSummary } from '@/lib/types';

interface ReactionMenuProps {
  reactions: ReactionSummary[];
  selectedId: string;
  onSelect: (id: string) => void;
}

const ReactionMenu: React.FC<ReactionMenuProps> = ({ reactions, selectedId, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(0);
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const selectedIndex = reactions.findIndex(r => r.id === selectedId);
    if (selectedIndex >= 0) {
      setFocusedIndex(selectedIndex);
    }
  }, [selectedId, reactions]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusedIndex((prev) => (prev + 1) % reactions.length);
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusedIndex((prev) => (prev - 1 + reactions.length) % reactions.length);
        break;
      case 'Enter':
        e.preventDefault();
        onSelect(reactions[focusedIndex].id);
        setIsOpen(false);
        buttonRef.current?.focus();
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        buttonRef.current?.focus();
        break;
    }
  };

  const handleItemClick = (id: string) => {
    onSelect(id);
    setIsOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div className="reaction-menu">
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        className="menu-button"
      >
        Select Reaction
      </button>

      {isOpen && (
        <div
          ref={menuRef}
          role="menu"
          aria-label="Nuclear reactions"
          onKeyDown={handleKeyDown}
          tabIndex={-1}
          className="menu-dropdown"
        >
          {reactions.map((reaction, index) => (
            <div
              key={reaction.id}
              role="menuitem"
              tabIndex={focusedIndex === index ? 0 : -1}
              aria-current={reaction.id === selectedId ? 'true' : undefined}
              onClick={() => handleItemClick(reaction.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  handleItemClick(reaction.id);
                }
              }}
              className={`menu-item ${reaction.id === selectedId ? 'selected' : ''} ${
                focusedIndex === index ? 'focused' : ''
              }`}
            >
              {reaction.name}
              {reaction.id === selectedId && <span className="checkmark">✓</span>}
            </div>
          ))}
        </div>
      )}

      <style jsx>{`
        .reaction-menu {
          position: relative;
          display: inline-block;
        }
        .menu-button {
          padding: 0.75rem 1.5rem;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 0.5rem;
          font-size: 1rem;
          cursor: pointer;
          transition: background 0.2s;
        }
        .menu-button:hover {
          background: #1d4ed8;
        }
        .menu-dropdown {
          position: absolute;
          top: 100%;
          left: 0;
          margin-top: 0.5rem;
          background: white;
          border: 1px solid #e5e7eb;
          border-radius: 0.5rem;
          box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1);
          min-width: 300px;
          max-height: 400px;
          overflow-y: auto;
          z-index: 50;
        }
        .menu-item {
          padding: 0.75rem 1rem;
          cursor: pointer;
          display: flex;
          justify-content: space-between;
          align-items: center;
          transition: background 0.1s;
        }
        .menu-item:hover,
        .menu-item.focused {
          background: #f3f4f6;
        }
        .menu-item.selected {
          background: #eff6ff;
          color: #2563eb;
          font-weight: 500;
        }
        .checkmark {
          margin-left: 0.5rem;
          color: #2563eb;
        }
      `}</style>
    </div>
  );
};

export default ReactionMenu;
