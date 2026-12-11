import React, { useCallback, useEffect, useRef, useState } from 'react';

const LINE_ONE = [
  { text: 'Sculpted', startDelay: 0.05, step: 0.032, className: '' },
  { text: ' ', startDelay: 0.31, step: 0, className: 'is-space' },
  { text: 'Light', startDelay: 0.34, step: 0.038, className: 'hero-italic-accent' },
];

const LINE_TWO = [
  { text: 'in', startDelay: 0.52, step: 0.035, className: '' },
  { text: ' ', startDelay: 0.59, step: 0, className: 'is-space' },
  { text: '18k Gold', startDelay: 0.62, step: 0.034, className: 'hero-gold-shimmer-word' },
];

const CANVAS_PAD = 110; // Extra room around headline so gold sparks fly freely without clipping

/**
 * GoldBlastHeadline
 * -----------------
 * Interactive couture typography engine for "Sculpted Light in 18k Gold":
 *  - Magnetic repulsion + tilt + molten 18k gold ignition on every individual letter
 *  - High-DPI HTML5 canvas firing faceted gold micro-flakes, 4-point diamond stars,
 *    and expanding champagne shockwave rings right from the cursor
 *  - Sends a real-time kinetic impulse to the 3D Architectural Cuff on blast!
 */
export default function GoldBlastHeadline({ heroRevealed, onTextBlast }) {
  const wrapRef = useRef(null);
  const canvasRef = useRef(null);
  const spotlightRef = useRef(null);
  const glyphRefs = useRef([]);

  // Particle & shockwave engine state (lives in refs for zero React re-renders at 60fps!)
  const particlesRef = useRef([]);
  const ringsRef = useRef([]);
  const rafRef = useRef(null);
  const lastSparkPosRef = useRef({ x: -999, y: -999, time: 0 });
  const activeGlyphSetRef = useRef(new Set());

  // Switch line masks to overflow: visible once the opening BOOM entrance finishes
  const [isInteractive, setIsInteractive] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    if (!heroRevealed) {
      setIsInteractive(false);
      return;
    }
    const timer = setTimeout(() => setIsInteractive(true), 1250);
    return () => clearTimeout(timer);
  }, [heroRevealed]);

  // Size the transparent particle canvas to cover the headline + generous spark margin
  const syncCanvasSize = useCallback(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;
    const rect = wrap.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.ceil(rect.width + CANVAS_PAD * 2);
    const height = Math.ceil(rect.height + CANVAS_PAD * 2);
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    const ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }, []);

  useEffect(() => {
    syncCanvasSize();
    window.addEventListener('resize', syncCanvasSize);
    return () => window.removeEventListener('resize', syncCanvasSize);
  }, [syncCanvasSize]);

  // Draw a crisp 4-point luxury diamond star
  const drawDiamondStar = (ctx, x, y, size, rot, alpha, color) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    const inner = size * 0.22;
    for (let i = 0; i < 8; i++) {
      const r = i % 2 === 0 ? size : inner;
      const angle = (i * Math.PI) / 4;
      const px = Math.cos(angle) * r;
      const py = Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  };

  // Start the lightweight 60fps canvas animation loop (stops automatically when idle!)
  const startParticleLoop = useCallback(() => {
    if (rafRef.current) return;

    const tick = () => {
      const canvas = canvasRef.current;
      if (!canvas) {
        rafRef.current = null;
        return;
      }
      const ctx = canvas.getContext('2d');
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = canvas.width / dpr;
      const ch = canvas.height / dpr;
      ctx.clearRect(0, 0, cw, ch);

      // 1. Update & draw expanding champagne-gold shockwave rings
      const nextRings = [];
      for (const ring of ringsRef.current) {
        ring.radius += (ring.maxRadius - ring.radius) * 0.14 + 2.2;
        ring.alpha *= 0.89;
        if (ring.alpha > 0.02 && ring.radius < ring.maxRadius) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(201, 160, 79, ${ring.alpha.toFixed(3)})`;
          ctx.lineWidth = ring.lineWidth * ring.alpha + 0.5;
          ctx.stroke();

          // Soft sunlit golden inner bloom on fresh shockwaves
          if (ring.alpha > 0.3) {
            const grad = ctx.createRadialGradient(
              ring.x,
              ring.y,
              0,
              ring.x,
              ring.y,
              ring.radius
            );
            grad.addColorStop(0, `rgba(247, 223, 158, ${(ring.alpha * 0.32).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(247, 223, 158, 0)');
            ctx.fillStyle = grad;
            ctx.fill();
          }
          ctx.restore();
          nextRings.push(ring);
        }
      }
      ringsRef.current = nextRings;

      // 2. Update & draw faceted gold dust, diamond stars & embers
      const nextParticles = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.945;
        p.vy = p.vy * 0.945 + p.gravity;
        p.rot += p.vRot;
        p.life -= p.decay;

        if (p.life > 0.02) {
          const twinkle = 0.65 + 0.35 * Math.sin(p.life * 26 + p.phase);
          const alpha = Math.min(1, p.life * 1.35) * twinkle;

          if (p.kind === 'star') {
            drawDiamondStar(ctx, p.x, p.y, p.size * (0.55 + p.life * 0.6), p.rot, alpha, p.color);
          } else if (p.kind === 'flake') {
            ctx.save();
            ctx.translate(p.x, p.y);
            ctx.rotate(p.rot);
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            const s = p.size * (0.45 + p.life * 0.55);
            ctx.beginPath();
            ctx.moveTo(0, -s);
            ctx.lineTo(s * 0.65, 0);
            ctx.lineTo(0, s);
            ctx.lineTo(-s * 0.65, 0);
            ctx.closePath();
            ctx.fill();
            ctx.restore();
          } else {
            ctx.save();
            ctx.globalAlpha = alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
            ctx.fill();
            ctx.restore();
          }

          nextParticles.push(p);
        }
      }
      particlesRef.current = nextParticles;

      if (ringsRef.current.length > 0 || particlesRef.current.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  // Spawn an explosive golden starburst + shockwave ring at local headline coordinates
  const emitGoldBlast = useCallback(
    (localX, localY, intensity = 'medium') => {
      const cx = localX + CANVAS_PAD;
      const cy = localY + CANVAS_PAD;

      const palette = ['#FFF9E6', '#F4D483', '#D4A84F', '#C18F35', '#E8C472', '#FFFFFF'];
      const count = intensity === 'supernova' ? 54 : intensity === 'entry' ? 30 : 9;
      const maxSpeed = intensity === 'supernova' ? 9.5 : intensity === 'entry' ? 6.8 : 3.8;

      if (intensity === 'supernova' || intensity === 'entry') {
        ringsRef.current.push({
          x: cx,
          y: cy,
          radius: 8,
          maxRadius: intensity === 'supernova' ? 210 : 145,
          alpha: intensity === 'supernova' ? 0.95 : 0.78,
          lineWidth: intensity === 'supernova' ? 2.6 : 1.8,
        });
      }
      if (intensity === 'supernova') {
        ringsRef.current.push({
          x: cx,
          y: cy,
          radius: 2,
          maxRadius: 130,
          alpha: 0.85,
          lineWidth: 1.4,
        });
      }

      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = (0.32 + Math.random() * 0.75) * maxSpeed;
        const roll = Math.random();
        const kind = roll < 0.34 ? 'star' : roll < 0.74 ? 'flake' : 'orb';

        particlesRef.current.push({
          x: cx + (Math.random() - 0.5) * 10,
          y: cy + (Math.random() - 0.5) * 10,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - (intensity === 'trail' ? 0.6 : 1.1),
          gravity: 0.045 + Math.random() * 0.055,
          size: kind === 'star' ? 4.5 + Math.random() * 5.2 : 2.2 + Math.random() * 3.4,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.24,
          life: 0.85 + Math.random() * 0.3,
          decay: intensity === 'trail' ? 0.028 + Math.random() * 0.015 : 0.017 + Math.random() * 0.012,
          phase: Math.random() * Math.PI * 2,
          color: palette[Math.floor(Math.random() * palette.length)],
          kind,
        });
      }

      startParticleLoop();
    },
    [startParticleLoop]
  );

  // Compute live magnetic repulsion + molten gold glow for EVERY letter
  const applyMagneticField = useCallback((clientX, clientY, blastBoost = 1) => {
    const radius = 155;
    glyphRefs.current.forEach((el, idx) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const gx = rect.left + rect.width * 0.5;
      const gy = rect.top + rect.height * 0.5;
      const dx = gx - clientX;
      const dy = gy - clientY;
      const dist = Math.hypot(dx, dy);

      if (dist < radius) {
        const force = Math.pow(1 - dist / radius, 1.55) * blastBoost;
        const safeDist = Math.max(dist, 14);
        // Push letters radially away from the cursor + graceful upward levitation
        const pushX = (dx / safeDist) * force * 24;
        const pushY = (dy / safeDist) * force * 18 - force * 13;
        const tilt = (dx / radius) * force * 22;
        const scale = 1 + force * 0.26;

        el.style.transform = `translate3d(${pushX.toFixed(1)}px, ${pushY.toFixed(1)}px, 0) rotate(${tilt.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
        el.style.setProperty('--ignite', force.toFixed(3));
        el.classList.add('is-ignited');
        activeGlyphSetRef.current.add(idx);
      } else if (activeGlyphSetRef.current.has(idx)) {
        el.style.transform = '';
        el.style.setProperty('--ignite', '0');
        el.classList.remove('is-ignited');
        activeGlyphSetRef.current.delete(idx);
      }
    });
  }, []);

  const resetAllGlyphs = useCallback(() => {
    glyphRefs.current.forEach((el) => {
      if (!el) return;
      el.style.transform = '';
      el.style.setProperty('--ignite', '0');
      el.classList.remove('is-ignited');
    });
    activeGlyphSetRef.current.clear();
  }, []);

  const handlePointerEnter = (e) => {
    setIsHovering(true);
    syncCanvasSize();
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    // Instant welcoming GOLDEN BLAST + live shockwave into the 3D Cuff!
    emitGoldBlast(lx, ly, 'entry');
    applyMagneticField(e.clientX, e.clientY, 1.35);
    onTextBlast?.(1.1);
    lastSparkPosRef.current = { x: lx, y: ly, time: performance.now() };
  };

  const handlePointerMove = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    // Glide golden spotlight prism directly beneath the cursor
    if (spotlightRef.current) {
      spotlightRef.current.style.transform = `translate3d(${lx.toFixed(1)}px, ${ly.toFixed(1)}px, 0)`;
    }

    applyMagneticField(e.clientX, e.clientY, 1);

    // Emit glittering gold sparks as the cursor sweeps across letters
    const now = performance.now();
    const moved = Math.hypot(lx - lastSparkPosRef.current.x, ly - lastSparkPosRef.current.y);
    if (moved > 26 && now - lastSparkPosRef.current.time > 34) {
      emitGoldBlast(lx, ly, 'trail');
      onTextBlast?.(0.28);
      lastSparkPosRef.current = { x: lx, y: ly, time: now };
    }
  };

  const handlePointerLeave = () => {
    setIsHovering(false);
    resetAllGlyphs();
  };

  const handleClick = (e) => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return;
    const lx = e.clientX - rect.left;
    const ly = e.clientY - rect.top;

    // Unexpected SUPERNOVA gold dust explosion + big 3D cuff spin kick!
    emitGoldBlast(lx, ly, 'supernova');
    applyMagneticField(e.clientX, e.clientY, 1.85);
    onTextBlast?.(2.6);

    setTimeout(() => {
      if (isHovering) applyMagneticField(e.clientX, e.clientY, 1);
    }, 180);
  };

  // Render helper assigning each character its own magnetic glyph ref
  let runningGlyphIndex = 0;
  const renderLine = (segments, lineKey) => (
    <span
      key={lineKey}
      className={`hero-line-mask ${lineKey === 'line2' ? 'hero-line-mask--second' : ''}`}
      aria-hidden="true"
    >
      {segments.map((seg, sIdx) => {
        if (seg.className === 'is-space') {
          return (
            <span key={`sp-${sIdx}`} className="kinetic-space">
              &nbsp;
            </span>
          );
        }
        return (
          <span key={`${seg.text}-${sIdx}`} className={`kinetic-word ${seg.className}`}>
            {seg.text.split('').map((char, cIdx) => {
              const glyphIdx = runningGlyphIndex++;
              const delay = (seg.startDelay + cIdx * seg.step).toFixed(3);
              return (
                <span
                  key={`${char}-${cIdx}`}
                  className="kinetic-char"
                  style={{ '--char-delay': `${delay}s` }}
                >
                  <span
                    ref={(el) => {
                      glyphRefs.current[glyphIdx] = el;
                    }}
                    className="blast-glyph"
                  >
                    {char === ' ' ? '\u00A0' : char}
                  </span>
                </span>
              );
            })}
          </span>
        );
      })}
    </span>
  );

  return (
    <div
      ref={wrapRef}
      className={`blast-headline-wrap ${isInteractive ? 'is-interactive' : ''} ${isHovering ? 'is-hovering' : ''}`}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      onClick={handleClick}
      title="Hover or click for molten gold burst"
    >
      {/* Cursor-following warm golden spotlight prism behind the serif letters */}
      <div ref={spotlightRef} className="blast-spotlight" aria-hidden="true" />

      {/* High-DPI transparent spark & shockwave particle layer */}
      <canvas ref={canvasRef} className="blast-particle-canvas" aria-hidden="true" />

      <h1
        className="display-serif hero-title hero-title--kinetic"
        aria-label="Sculpted Light in 18k Gold"
      >
        {renderLine(LINE_ONE, 'line1')}
        {renderLine(LINE_TWO, 'line2')}
      </h1>
    </div>
  );
}
