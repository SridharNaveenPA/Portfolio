/**
 * useSwipe — custom hook for vertical swipe gesture detection.
 * Works on touch screens (mobile) and handles pointer events.
 *
 * Returns ref to attach to the swipeable element.
 *
 * @param {Function} onSwipeUp   — called when user swipes up (next)
 * @param {Function} onSwipeDown — called when user swipes down (prev)
 * @param {number}   threshold   — minimum px distance to register as swipe (default: 50)
 */

import { useRef, useCallback } from 'react';

export function useSwipe(onSwipeUp, onSwipeDown, threshold = 50) {
  const touchStartY = useRef(null);
  const touchStartTime = useRef(null);

  const handleTouchStart = useCallback((e) => {
    touchStartY.current = e.touches[0].clientY;
    touchStartTime.current = Date.now();
  }, []);

  const handleTouchEnd = useCallback((e) => {
    if (touchStartY.current === null) return;

    const deltaY = touchStartY.current - e.changedTouches[0].clientY;
    const elapsed = Date.now() - touchStartTime.current;

    // Accept fast flicks (< 300ms, > 20px) or slow deliberate swipes (> threshold)
    const isFastFlick = elapsed < 300 && Math.abs(deltaY) > 20;
    const isSlowSwipe = Math.abs(deltaY) > threshold;

    if (isFastFlick || isSlowSwipe) {
      if (deltaY > 0) {
        onSwipeUp?.();
      } else {
        onSwipeDown?.();
      }
    }

    touchStartY.current = null;
    touchStartTime.current = null;
  }, [onSwipeUp, onSwipeDown, threshold]);

  const handleTouchMove = useCallback((e) => {
    // Prevent page scroll while swiping inside the viewer
    e.preventDefault();
  }, []);

  return { handleTouchStart, handleTouchEnd, handleTouchMove };
}
