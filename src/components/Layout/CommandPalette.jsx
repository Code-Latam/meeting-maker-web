import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { useAuthStore, useUIStore } from '../../store';
import { filterNavItems, secondaryNavItems } from './navItems';

export function CommandPalette() {
  const { isCommandPaletteOpen, closeCommandPalette } = useUIStore();
  const { isChildClient, agencyClient } = useAuthStore();
  const navigate = useNavigate();

  const inputRef = useRef(null);
  const restoreFocusRef = useRef(null);
  const listRef = useRef(null);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  // Command source: permission-filtered nav items + secondary destinations
  const commands = useMemo(() => {
    const nav = filterNavItems({
      isChildClient,
      isAgency: agencyClient?.isAgency || false,
    });
    const extras = secondaryNavItems.filter((i) => !i.childBlocked || !isChildClient);
    return [...nav, ...extras];
  }, [isChildClient, agencyClient]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) => c.label.toLowerCase().includes(q) || c.path.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Global Ctrl/Cmd+K listener
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        useUIStore.getState().toggleCommandPalette();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Open side effects: save focus, reset query, focus input; restore focus on close
  useEffect(() => {
    if (!isCommandPaletteOpen) return;
    restoreFocusRef.current = document.activeElement;
    setQuery('');
    setActiveIndex(0);
    inputRef.current?.focus();
    return () => restoreFocusRef.current?.focus();
  }, [isCommandPaletteOpen]);

  // Reset active index when query changes
  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  // Keep active item in view
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex]);

  if (!isCommandPaletteOpen) return null;

  const select = (cmd) => {
    navigate(cmd.path);
    closeCommandPalette();
  };

  const onInputKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % Math.max(results.length, 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + results.length) % Math.max(results.length, 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (results[activeIndex]) select(results[activeIndex]);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      closeCommandPalette();
    }
  };

  return createPortal(
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center pt-[15vh] bg-black/40 backdrop-blur-sm p-4"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) closeCommandPalette();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-lg rounded-xl border border-gray-200 bg-white shadow-lg overflow-hidden"
      >
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={onInputKeyDown}
          placeholder="Search pages…"
          role="combobox"
          aria-expanded="true"
          aria-controls="palette-listbox"
          className="w-full px-4 py-3 text-sm border-b border-gray-100 outline-none"
        />
        <ul
          id="palette-listbox"
          role="listbox"
          ref={listRef}
          className="max-h-72 overflow-y-auto p-1"
        >
          {results.map((cmd, i) => (
            <li key={cmd.id} role="option" aria-selected={i === activeIndex} data-active={i === activeIndex}>
              <button
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => select(cmd)}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-left transition-colors ${
                  i === activeIndex ? 'bg-gray-100 text-gray-900' : 'text-gray-600'
                }`}
              >
                <cmd.icon
                  size={16}
                  strokeWidth={1.75}
                  className={i === activeIndex ? 'text-primary-600' : 'text-gray-400'}
                />
                <span className="flex-1">{cmd.label}</span>
                <span className="text-xs text-gray-400">{cmd.path}</span>
              </button>
            </li>
          ))}
          {results.length === 0 && (
            <li className="px-3 py-6 text-center text-sm text-gray-400">No matches</li>
          )}
        </ul>
      </div>
    </div>,
    document.body
  );
}