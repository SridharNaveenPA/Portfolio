/**
 * useKeyboard — attaches keyboard navigation to the reels viewer.
 * Arrow Up / Arrow Down / Page Up / Page Down navigate between videos.
 * Escape closes the viewer.
 */

import { useEffect } from 'react';

export function useKeyboard({ onNext, onPrev, onClose, enabled = true }) {
  useEffect(() => {
    if (!enabled) return;

    const handler = (e) => {
      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          e.preventDefault();
          onNext?.();
          break;
        case 'ArrowUp':
        case 'PageUp':
          e.preventDefault();
          onPrev?.();
          break;
        case 'Escape':
          e.preventDefault();
          onClose?.();
          break;
        default:
          break;
      }
    };

    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onNext, onPrev, onClose, enabled]);
}
