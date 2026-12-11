import React, { useCallback } from 'react';
import GoldBlastHeadline from './GoldBlastHeadline';

/**
 * Chapter 01 — Hero Reveal
 * ------------------------
 * Combines the synchronized opening BOOM choreography with the interactive
 * GoldBlastHeadline (magnetic letter shatter + molten gold starburst + live
 * shockwave impulse straight into the 3D Architectural Cuff!).
 */
export default function HeroChapter({
  scrollPercent,
  angleReadout,
  onBeginStory,
  heroRevealKey,
  heroRevealed,
  onReplayIntro,
  storyStateRef,
}) {
  const clampedBar = Math.min(100, Math.max(18, scrollPercent));

  // Feed headline hover/click blast impulses directly into the 3D WebGL stage
  const handleTextBlast = useCallback(
    (strength = 1) => {
      if (!storyStateRef?.current) return;
      storyStateRef.current.blastVelocity = Math.min(
        0.26,
        (storyStateRef.current.blastVelocity || 0) + strength * 0.045
      );
      storyStateRef.current.blastPulse = Math.min(
        1,
        (storyStateRef.current.blastPulse || 0) + strength * 0.45
      );
    },
    [storyStateRef]
  );

  return (
    <section
      id="hero"
      className={`hero-section ${heroRevealed ? 'is-revealed' : 'is-waiting'}`}
    >
      {/* Subtle golden radial burst ring timed right as the 3D cuff sweeps in */}
      {heroRevealed && (
        <div
          key={`halo-${heroRevealKey}`}
          className="hero-boom-halo"
          aria-hidden="true"
        />
      )}

      <div className="hero-inner">
        {/* Left editorial kinetic typography block */}
        <div className="hero-copy" key={`copy-${heroRevealKey}`}>
          <div className="hero-eyebrow-row">
            <span className="hero-eyebrow-rule" aria-hidden="true" />
            <p className="eyebrow hero-eyebrow-kinetic">
              COLLECTION 01 — ARCHITECTURAL GOLD
            </p>
          </div>

          {/* Interactive Magnetic Shatter + Molten Gold Starburst Headline */}
          <GoldBlastHeadline
            heroRevealed={heroRevealed}
            onTextBlast={handleTextBlast}
          />

          <p className="hero-subtitle hero-subtitle--kinetic">
            Contemporary forms cast in solid recycled gold, crafted to move with light.
          </p>

          <div className="hero-cta-wrap">
            <button
              type="button"
              className="hero-cta hero-cta--luxury"
              onClick={onBeginStory}
            >
              <span className="hero-cta-label">Begin the 3D Story</span>
              <span className="hero-cta-arrow" aria-hidden="true">↓</span>
            </button>
          </div>
        </div>

        {/* Right architectural hairline reticle framing the live 3D gold cuff */}
        <div
          id="hero-3d-target"
          className={`hero-reticle-stage ${heroRevealed ? 'is-revealed' : ''}`}
          key={`reticle-${heroRevealKey}`}
          aria-hidden="true"
        >
          <div className="reticle-frame">
            <span className="reticle-cross reticle-cross--tl" />
            <span className="reticle-cross reticle-cross--tr" />
            <span className="reticle-cross reticle-cross--bl" />
            <span className="reticle-cross reticle-cross--br" />

            <span className="reticle-axis-line reticle-axis-line--top" />
            <span className="reticle-axis-line reticle-axis-line--bottom" />
            <span className="reticle-axis-line reticle-axis-line--left" />
            <span className="reticle-axis-line reticle-axis-line--right" />

            <span className="reticle-meta reticle-meta--tl">01 // AXIS</span>
            <span className="reticle-meta reticle-meta--tr">
              +{angleReadout.toFixed(1)}°
            </span>
          </div>
        </div>
      </div>

      {/* Bottom-left subtle button to replay the opening BOOM choreography anytime */}
      <button
        type="button"
        className="hero-replay-btn"
        onClick={onReplayIntro}
        title="Replay opening animation"
      >
        <span aria-hidden="true">✦</span>
        <span>Replay Intro</span>
      </button>

      {/* Bottom-right scroll cue */}
      <div className="hero-scroll-indicator">
        <span className="hero-scroll-text">01 / 05 — SCROLL TO ROTATE</span>
        <div className="hero-scroll-bar">
          <div
            className="hero-scroll-bar-fill"
            style={{ width: `${clampedBar}%` }}
          />
        </div>
      </div>
    </section>
  );
}
