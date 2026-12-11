import React, { useRef } from 'react';
import {
  CRAFTSMANSHIP_PILLS,
  FINISH_LIST,
  SCULPTURES,
} from '../../data/sculptures';

/**
 * Chapter 03 — Materiality & Craft ("Four Finishes of Light")
 * -----------------------------------------------------------
 * Lets visitors switch live PBR metal finishes (18k Yellow Gold, Warm Rose Gold,
 * Brushed Satin, Sterling Platinum), choose any of the 4 sculptures, and drag
 * directly on the right studio frame to rotate the 3D piece 360° above the plinth!
 */
export default function CraftChapter({
  activeFinish,
  onSelectFinish,
  studioPieceIndex,
  onSelectStudioPiece,
  storyStateRef,
  onResetRotation,
}) {
  const draggingRef = useRef(false);
  const lastPointerRef = useRef({ x: 0, y: 0 });

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };

    // Feed drag deltas directly into the 3D ScrollStage rotation state
    storyStateRef.current.dragRotY += dx * 0.012;
    storyStateRef.current.dragRotX = Math.max(
      -0.85,
      Math.min(0.85, storyStateRef.current.dragRotX + dy * 0.008)
    );
  };

  const handlePointerUp = (e) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <section id="craft" className="craft-section">
      <div className="craft-inner">
        {/* Left Craftsmanship & Finish Switcher Column */}
        <div className="craft-copy">
          <p className="eyebrow">CHAPTER 03 — MATERIALITY &amp; CRAFT</p>
          <h2 className="display-serif craft-title">
            Four Finishes
            <br />
            of Light
          </h2>
          <p className="craft-desc">
            Hand-burnished 18k solid gold reveals its true character through the
            play of refraction. Crafted using traditional lost-wax casting
            methods in our atelier, each finish captures the essence of
            light&mdash;from deep sunlit warmth to soft matte luster.
          </p>

          {/* Interactive 4-Swatch Finish Switcher */}
          <div className="finish-panel">
            <div className="finish-panel-header">
              <span className="finish-panel-title">Finish Switcher</span>
              <span className="finish-active-spec">
                {activeFinish.purity} · {activeFinish.surfaceNote}
              </span>
            </div>

            <div className="finish-swatches" role="radiogroup" aria-label="Metal Finish">
              {FINISH_LIST.map((item) => {
                const isActive = item.id === activeFinish.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={isActive}
                    className={`finish-swatch-btn ${isActive ? 'is-active' : ''}`}
                    onClick={() => onSelectFinish(item.id)}
                  >
                    <span className="finish-orb-ring">
                      <span
                        className="finish-orb"
                        style={{ background: item.swatchGradient }}
                      />
                    </span>
                    <span className="finish-label">{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Sculpture selector so visitor can test all 4 pieces on the plinth */}
          <div className="studio-piece-switcher">
            <span className="studio-piece-label">Sculpture:</span>
            {SCULPTURES.map((piece, idx) => (
              <button
                key={piece.id}
                type="button"
                className={`studio-piece-btn ${studioPieceIndex === idx ? 'is-active' : ''}`}
                onClick={() => onSelectStudioPiece(idx)}
              >
                {piece.railLabel}
              </button>
            ))}
          </div>

          {/* Craftsmanship Badges */}
          <div className="craft-pills">
            {CRAFTSMANSHIP_PILLS.map((pill) => (
              <span key={pill} className="craft-pill">
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Right Interactive 360° Studio Plinth Frame (captures drag gestures for the 3D scene) */}
        <div
          id="craft-3d-target"
          className="craft-viewport-frame"
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          role="region"
          aria-label="Interactive 3D gold sculpture preview — drag horizontally or vertically to inspect 360 degrees"
        >
          <button
            type="button"
            className="craft-viewport-reset"
            onPointerDown={(e) => e.stopPropagation()}
            onClick={onResetRotation}
          >
            Reset Angle
          </button>

          <div className="craft-viewport-hint">
            <span aria-hidden="true">⟲</span>
            <span>Drag to inspect 360°</span>
          </div>
        </div>
      </div>
    </section>
  );
}
