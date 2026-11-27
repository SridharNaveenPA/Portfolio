/**
 * ReelSlide — renders a single video in the reels viewer.
 *
 * Responsibilities:
 *  - Play/pause based on whether this slide is active
 *  - Autoplay muted; expose mute/unmute control
 *  - Show loading and error states
 *  - Display title and progress bar
 *  - Respect browser autoplay policy (muted autoplay is universally allowed)
 */

import { useRef, useEffect, useState } from 'react';
import { VolumeOn, VolumeOff } from './ui/Icons';
import '../styles/reels.css';

export default function ReelSlide({
  video,          // { id, title, url, poster }
  isActive,       // boolean — is this the currently visible slide?
  position,       // 'active' | 'prev' | 'next' | 'hidden'
  isMuted,        // boolean — global mute state
  onMuteToggle,   // () => void
  index,          // 0-based index of this video
  total,          // total video count
}) {
  const videoRef = useRef(null);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);

  /* ---- Play/pause management ---- */
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (isActive) {
      el.muted = isMuted;
      // Attempt autoplay — browsers always allow muted autoplay
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Autoplay blocked — user will need to tap to play
          // This is acceptable; video remains paused with poster visible
        });
      }
    } else {
      el.pause();
      // Reset to start so it's fresh when swiped back to
      el.currentTime = 0;
    }
  }, [isActive, isMuted]);

  /* ---- Sync mute state ---- */
  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    el.muted = isMuted;
  }, [isMuted]);

  /* ---- Progress tracking ---- */
  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !el.duration) return;
    setProgress((el.currentTime / el.duration) * 100);
  };

  /* ---- Load event handlers ---- */
  const handleCanPlay = () => {
    setIsLoading(false);
    setHasError(false);
  };

  const handleLoadStart = () => {
    setIsLoading(true);
    setHasError(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  /* ---- Loop the video ---- */
  const handleEnded = () => {
    const el = videoRef.current;
    if (!el) return;
    el.currentTime = 0;
    el.play().catch(() => {});
  };

  const slideClass = [
    'reel-slide',
    `reel-slide--${position}`,
  ].join(' ');

  return (
    <div className={slideClass} aria-hidden={!isActive}>
      <div className="reel__video-container">
        {/* Loading spinner */}
        {isLoading && !hasError && (
          <div className="reel__loading" aria-label="Loading video">
            <div className="reel__spinner" />
          </div>
        )}

        {/* Error state */}
        {hasError && (
          <div className="reel__error" role="alert">
            <span className="reel__error-icon">⚠</span>
            <span>Video unavailable</span>
          </div>
        )}

        {/* Video element */}
        <video
          ref={videoRef}
          className="reel__video"
          src={video.url}
          poster={video.poster || undefined}
          playsInline
          muted={isMuted}
          preload={isActive ? 'auto' : 'metadata'}
          onLoadStart={handleLoadStart}
          onCanPlay={handleCanPlay}
          onTimeUpdate={handleTimeUpdate}
          onEnded={handleEnded}
          onError={handleError}
          aria-label={video.title}
        />

        {/* Top gradient */}
        <div className="reel__gradient-top" />

        {/* Bottom gradient */}
        <div className="reel__gradient-bottom" />

        {/* Progress bar (mobile only via CSS) */}
        <div
          className="reel__progress-bar"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />

        {/* Top bar: mute control */}
        <div className="reel__top-bar">
          {/* Spacer on left */}
          <div />

          <button
            className="reel__mute-btn"
            onClick={onMuteToggle}
            aria-label={isMuted ? 'Unmute video' : 'Mute video'}
          >
            {isMuted ? (
              <VolumeOff aria-hidden="true" />
            ) : (
              <VolumeOn aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Bottom info */}
        <div className="reel__info">
          <p className="reel__title">{video.title}</p>
          <p className="reel__counter">
            {index + 1} / {total}
          </p>
        </div>
      </div>
    </div>
  );
}
