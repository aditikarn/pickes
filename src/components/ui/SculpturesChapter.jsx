import React from 'react';
import { SCULPTURES } from '../../data/sculptures';

/**
 * Chapter 02 — The Four Sculptures (Scroll-Driven 3D Story)
 * ---------------------------------------------------------
 * Left column stays sticky on a soft warm-stone stage with the vertical
 * chapter rail and minimalist spec callouts, while the right column scrolls
 * smoothly through all 4 sculptures (Cuff -> Signet -> Hoops -> Medallion).
 */
export default function SculpturesChapter({
  activeSculptureIndex,
  beatRefs,
  onJumpToBeat,
  onInspectPiece,
}) {
  const activePiece = SCULPTURES[activeSculptureIndex] || SCULPTURES[0];

  return (
    <section id="sculptures" className="sculptures-section">
      {/* Left Sticky Warm-Stone Stage (3D sculpture floats centered right over this area) */}
      <div className="sculptures-stage-col">
        <div id="sculptures-3d-target" className="sculptures-3d-target" aria-hidden="true" />
        {/* Vertical Chapter Rail */}
        <nav className="chapter-rail" aria-label="Sculpture chapters">
          {SCULPTURES.map((piece, idx) => (
            <button
              key={piece.id}
              type="button"
              className={`rail-item ${idx === activeSculptureIndex ? 'is-active' : ''}`}
              onClick={() => onJumpToBeat(idx)}
            >
              <span className="rail-dot" aria-hidden="true" />
              <span className="rail-num">{piece.number}</span>
              <span className="rail-label">{piece.railLabel}</span>
            </button>
          ))}
        </nav>

        {/* Minimal Hairline Spec Callouts synced to active sculpture */}
        <div className="stage-callouts" key={activePiece.id} aria-hidden="true">
          {activePiece.callouts.map((callout) => (
            <div
              key={callout.label}
              className="stage-callout"
              style={{ top: callout.top, left: callout.left }}
            >
              {callout.align === 'right' ? (
                <>
                  <span className="stage-callout-dot" />
                  <span className="stage-callout-line" />
                  <span>{callout.label}</span>
                </>
              ) : (
                <>
                  <span>{callout.label}</span>
                  <span className="stage-callout-line" />
                  <span className="stage-callout-dot" />
                </>
              )}
            </div>
          ))}
        </div>

        <div className="stage-piece-badge">
          {activePiece.number} / 04 · {activePiece.shortTitle}
        </div>
      </div>

      {/* Right Scrolling Editorial Narrative Column */}
      <div className="sculptures-narrative-col">
        {SCULPTURES.map((piece, idx) => {
          const isActive = idx === activeSculptureIndex;
          return (
            <article
              key={piece.id}
              ref={(el) => {
                beatRefs.current[idx] = el;
              }}
              data-beat-index={idx}
              className={`sculpture-beat ${isActive ? 'is-active' : ''}`}
            >
              <p className="eyebrow">{piece.chapterTag}</p>
              <h2 className="display-serif sculpture-beat-title">
                {piece.title}
              </h2>
              <p className="sculpture-beat-desc">{piece.description}</p>

              <div className="stat-strip">
                <div className="stat-item">
                  WEIGHT:<strong>{piece.weight}</strong>
                </div>
                <span className="stat-divider" aria-hidden="true" />
                <div className="stat-item">
                  PURITY:<strong>{piece.purity}</strong>
                </div>
                <span className="stat-divider" aria-hidden="true" />
                <div className="stat-item">
                  FINISH:<strong>{piece.finish}</strong>
                </div>
              </div>

              <div className="beat-actions">
                <button
                  type="button"
                  className="beat-scroll-hint"
                  onClick={() => {
                    if (idx < SCULPTURES.length - 1) {
                      onJumpToBeat(idx + 1);
                    } else {
                      document
                        .getElementById('craft')
                        ?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  <span>{piece.nextHint}</span>
                  <span aria-hidden="true">↓</span>
                </button>

                <button
                  type="button"
                  className="beat-inspect-link"
                  onClick={() => onInspectPiece(piece)}
                >
                  Inspect 360° →
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
