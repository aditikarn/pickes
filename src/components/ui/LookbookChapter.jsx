import React from 'react';
import { SCULPTURES } from '../../data/sculptures';

/**
 * Chapter 04 — Curated Lookbook
 * -----------------------------
 * 4-column Warm Pearl editorial cards showcasing all four sculptural gold pieces
 * on pale travertine pedestals. Clicking "View in 3D ->" launches the live
 * interactive 360° Three.js Studio Inspector for that exact piece.
 */
export default function LookbookChapter({ onInspectPiece }) {
  return (
    <section id="lookbook" className="lookbook-section">
      <div className="lookbook-inner">
        <div className="lookbook-header">
          <p className="eyebrow">CHAPTER 04 — THE EDITION</p>
          <h2 className="display-serif lookbook-title">Curated Lookbook</h2>
        </div>

        <div className="lookbook-grid">
          {SCULPTURES.map((piece) => (
            <article key={piece.id} className="lookbook-card">
              <div className="lookbook-img-wrap">
                <img
                  src={piece.lookbookImage}
                  alt={`${piece.shortTitle} in 18k sculptural gold resting on travertine stone`}
                  className="lookbook-img"
                  loading="lazy"
                />
              </div>

              <h3 className="lookbook-card-title">{piece.shortTitle}</h3>
              <p className="lookbook-card-meta">
                18k Gold · {piece.weight}
              </p>

              <button
                type="button"
                className="lookbook-card-cta"
                onClick={() => onInspectPiece(piece)}
              >
                <span>View in 3D</span>
                <span aria-hidden="true">→</span>
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
