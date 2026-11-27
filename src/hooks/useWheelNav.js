/**
 * useWheelNav — mouse-wheel vertical navigation for the reels viewer.
 * Debounced to prevent firing multiple times per scroll gesture.
 *
 * @param {Function} onNext    — scroll down = next video
 * @param {Function} onPrev    — scroll up = previous video
 * @param {boolean}  enabled   — disable during transition to prevent skipping
 * @param {number}   cooldown  — ms between accepted wheel events (default: 700)
 */

import { useEffect, useRef } from 'react';

export function useWheelNav(onNext, onPrev, enabled = true, cooldown = 700) {
  const lastFiredAt = useRef(0);

  useEffect(() => {
    if (!enabled) return;

    const handler = (e) => {
      e.preventDefault();

      const now = Date.now();
      if (now - lastFiredAt.current < cooldown) return;
      lastFiredAt.current = now;

      if (e.deltaY > 0) {
        onNext?.();
      } else if (e.deltaY < 0) {
        onPrev?.();
      }
    };

    window.addEventListener('wheel', handler, { passive: false });
    return () => window.removeEventListener('wheel', handler);
  }, [onNext, onPrev, enabled, cooldown]);
}
