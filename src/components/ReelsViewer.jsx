/**
 * ReelsViewer — full-screen Instagram Reels-inspired video viewer.
 *
 * Features:
 *  - Vertical navigation (swipe, wheel, keyboard, buttons)
 *  - One active video at a time
 *  - Autoplay muted, with global mute toggle
 *  - Desktop: side navigation arrows + progress dots + side info panel
 *  - Mobile: touch swipe navigation + progress dots inside video
 *  - Close button returns to homepage
 */

import { useState, useCallback, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import ReelSlide from './ReelSlide';
import { useSwipe } from '../hooks/useSwipe';
import { useKeyboard } from '../hooks/useKeyboard';
import { useWheelNav } from '../hooks/useWheelNav';
import { Close, ArrowUp, ArrowDown } from './ui/Icons';
import videos from '../data/videos';
import '../styles/reels.css';

export default function ReelsViewer() {
  const navigate = useNavigate();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const total = videos.length;

  /* ---- Navigation guards ---- */
  const canGoNext = currentIndex < total - 1;
  const canGoPrev = currentIndex > 0;

  const goNext = useCallback(() => {
    if (!canGoNext || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((i) => i + 1);
    setTimeout(() => setIsTransitioning(false), 420);
  }, [canGoNext, isTransitioning]);

  const goPrev = useCallback(() => {
    if (!canGoPrev || isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((i) => i - 1);
    setTimeout(() => setIsTransitioning(false), 420);
  }, [canGoPrev, isTransitioning]);

  const handleClose = useCallback(() => {
    navigate('/', { replace: false });
  }, [navigate]);

  const toggleMute = useCallback(() => {
    setIsMuted((m) => !m);
  }, []);

  /* ---- Attach navigation hooks ---- */
  const { handleTouchStart, handleTouchEnd, handleTouchMove } = useSwipe(
    goNext,
    goPrev,
    50
  );

  useKeyboard({ onNext: goNext, onPrev: goPrev, onClose: handleClose, enabled: true });
  useWheelNav(goNext, goPrev, !isTransitioning);

  /* ---- Lock body scroll while viewer is open ---- */
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  /* ---- Determine slide position for each video ---- */
  const getPosition = (index) => {
    if (index === currentIndex) return 'active';
    if (index === currentIndex - 1) return 'prev';
    if (index === currentIndex + 1) return 'next';
    return 'hidden';
  };

  /* ---- Only render adjacent slides (active + neighbors) for perf ---- */
  const shouldRender = (index) => {
    return Math.abs(index - currentIndex) <= 1;
  };

  return (
    <div
      className="reels-viewer reels-viewer-enter"
      role="main"
      aria-label="Video portfolio viewer"
    >
      {/* ---- Close button ---- */}
      <button
        className="reels-close-btn"
        onClick={handleClose}
        aria-label="Close viewer and return to home"
      >
        <Close aria-hidden="true" />
        <span>Back</span>
      </button>

      {/* ---- Slide track (touch/swipe target) ---- */}
      <div
        className="reels-track"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchMove={handleTouchMove}
      >
        {videos.map((video, index) =>
          shouldRender(index) ? (
            <ReelSlide
              key={video.id}
              video={video}
              isActive={index === currentIndex}
              position={getPosition(index)}
              isMuted={isMuted}
              onMuteToggle={toggleMute}
              index={index}
              total={total}
            />
          ) : null
        )}
      </div>

      {/* ---- Desktop: side progress dots ---- */}
      <nav
        className="reels-nav"
        aria-label="Video navigation"
      >
        {/* Up arrow */}
        <button
          className="reels-nav__btn"
          onClick={goPrev}
          disabled={!canGoPrev}
          aria-label="Previous video"
        >
          <ArrowUp aria-hidden="true" />
        </button>

        {/* Progress dots */}
        <div className="reel__progress-dots" aria-hidden="true">
          {videos.map((_, i) => (
            <div
              key={i}
              className={`reel__dot${i === currentIndex ? ' reel__dot--active' : ''}`}
            />
          ))}
        </div>

        {/* Down arrow */}
        <button
          className="reels-nav__btn"
          onClick={goNext}
          disabled={!canGoNext}
          aria-label="Next video"
        >
          <ArrowDown aria-hidden="true" />
        </button>
      </nav>

      {/* ---- Desktop: side info panel ---- */}
      <aside className="reels-side-info" aria-label="Creator info">
        <p className="reels-side-info__name">Sridhar Naveen</p>
        <p className="reels-side-info__handle">@sridharnaveenn</p>
      </aside>

      {/* ---- Screen reader announcements ---- */}
      <div
        role="status"
        aria-live="polite"
        className="sr-only"
      >
        {`Video ${currentIndex + 1} of ${total}: ${videos[currentIndex]?.title}`}
      </div>
    </div>
  );
}
