import React, { useEffect, useState } from 'react';

/**
 * IntroCurtain
 * ------------
 * Dramatic ~1-second couture opening sequence:
 *   1. Central golden light flare expands ("boom" energy)
 *   2. Oversized PICKES serif wordmark locks into sharp focus
 *   3. Top & bottom Deep Espresso velvet curtains part cleanly to reveal
 *      the synchronized 3D gold cuff + kinetic Hero serif headline!
 */
export default function IntroCurtain({ introKey, onRevealStart, onComplete }) {
  const [phase, setPhase] = useState('impact'); // 'impact' | 'parting' | 'gone'

  useEffect(() => {
    setPhase('impact');

    // Start parting curtains & launch the Hero typography + 3D Cuff BOOM right on beat
    const partTimer = setTimeout(() => {
      setPhase('parting');
      onRevealStart?.();
    }, 780);

    // Unmount overlay cleanly after the split curtain finishes opening
    const doneTimer = setTimeout(() => {
      setPhase('gone');
      onComplete?.();
    }, 1520);

    return () => {
      clearTimeout(partTimer);
      clearTimeout(doneTimer);
    };
  }, [introKey, onRevealStart, onComplete]);

  if (phase === 'gone') return null;

  return (
    <div
      className={`intro-curtain ${phase === 'parting' ? 'is-parting' : ''}`}
      aria-hidden="true"
    >
      {/* Top & bottom parting velvet panels */}
      <div className="intro-panel intro-panel--top" />
      <div className="intro-panel intro-panel--bottom" />

      {/* Center golden boom flash + hairline + PICKES wordmark */}
      <div className="intro-center">
        <div className="intro-gold-flare" />
        <div className="intro-hairline intro-hairline--left" />
        <div className="intro-wordmark-wrap">
          <span className="intro-wordmark">PICKES</span>
          <span className="intro-submark">18K ARCHITECTURAL GOLD</span>
        </div>
        <div className="intro-hairline intro-hairline--right" />
      </div>
    </div>
  );
}
