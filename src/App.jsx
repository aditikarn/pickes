import React, { useCallback, useEffect, useRef, useState } from 'react';

import { FINISHES } from './data/sculptures';
import JewelleryCanvas from './components/scene/JewelleryCanvas';
import InspectorModal from './components/scene/InspectorModal';
import IntroCurtain from './components/ui/IntroCurtain';
import Navbar from './components/ui/Navbar';
import HeroChapter from './components/ui/HeroChapter';
import SculpturesChapter from './components/ui/SculpturesChapter';
import CraftChapter from './components/ui/CraftChapter';
import LookbookChapter from './components/ui/LookbookChapter';
import AtelierFooter from './components/ui/AtelierFooter';

/**
 * App
 * ---
 * Root React component for the PICKES 5-chapter Scroll-Driven 3D website.
 * Connects browser scroll progress, selected 18k gold finish state,
 * interactive 360° drag rotation, and the 3D Lookbook Inspector modal.
 */
export default function App() {
  // Selected metal finish (shared live across the entire 3D scene & inspector)
  const [finishId, setFinishId] = useState('yellowGold');
  // Which of the 4 sculptures (0..3) is highlighted while scrolling Chapter 02
  const [activeSculptureIndex, setActiveSculptureIndex] = useState(0);
  // Which sculpture is displayed on the interactive travertine plinth in Chapter 03
  const [studioPieceIndex, setStudioPieceIndex] = useState(2); // Starts on Twisted Hoops
  // Active top-level chapter for navigation & canvas framing
  const [activeSection, setActiveSection] = useState('hero');
  // Scroll progress percentage + subtle reactive reticle angle in Hero
  const [scrollPercent, setScrollPercent] = useState(20);
  const [angleReadout, setAngleReadout] = useState(12.4);
  // Optional sculpture open inside the interactive 360° Studio Inspector modal
  const [inspectedSculpture, setInspectedSculpture] = useState(null);
  // Piece name forwarded to the Chapter 05 Private Atelier dropdown
  const [inquiryPiece, setInquiryPiece] = useState('');
  // Opening cinematic BOOM intro + replay trigger
  const [introKey, setIntroKey] = useState(1);
  const [heroRevealed, setHeroRevealed] = useState(false);
  const [heroRevealKey, setHeroRevealKey] = useState(1);

  // Refs to each of the 4 narrative beats in Chapter 02
  const beatRefs = useRef([]);

  // High-frequency mutable state read at 60fps inside Three.js useFrame
  // (using a ref instead of useState avoids unnecessary React re-renders while scrolling!)
  const storyStateRef = useRef({
    section: 'hero',
    scrollYProgress: 0,
    dragRotX: 0.08,
    dragRotY: 0,
    blastVelocity: 0,
    blastPulse: 0,
    // Live normalized viewport coordinates of the active 3D stage box
    targetNdcX: 0.43,
    targetNdcY: 0,
    targetWidthRatio: 0.45,
    targetHeightRatio: 0.62,
    hasMeasuredTarget: false,
  });

  const activeFinish = FINISHES[finishId] || FINISHES.yellowGold;

  // Track window scroll to drive 3D choreography smoothly across all 5 chapters
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;

      storyStateRef.current.scrollYProgress = progress;

      // Subtle HUD updates for the Hero reticle & scroll progress bar
      setScrollPercent(Math.round(20 + progress * 80));
      setAngleReadout(12.4 + progress * 48.0);

      // Determine which section currently occupies the center of the viewport
      const midViewport = window.innerHeight * 0.48;
      const sculpturesEl = document.getElementById('sculptures');
      const craftEl = document.getElementById('craft');
      const lookbookEl = document.getElementById('lookbook');
      const atelierEl = document.getElementById('atelier');

      let nextSection = 'hero';
      if (atelierEl && atelierEl.getBoundingClientRect().top <= midViewport) {
        nextSection = 'atelier';
      } else if (lookbookEl && lookbookEl.getBoundingClientRect().top <= midViewport) {
        nextSection = 'lookbook';
      } else if (craftEl && craftEl.getBoundingClientRect().top <= midViewport) {
        nextSection = 'craft';
      } else if (sculpturesEl && sculpturesEl.getBoundingClientRect().top <= midViewport) {
        nextSection = 'sculptures';
      }

      storyStateRef.current.section = nextSection;
      setActiveSection(nextSection);

      // Measure the exact live DOM box for the active 3D stage so mobile, tablet & desktop
      // always align every 3D gold sculpture dead-center inside its intended frame!
      const targetId =
        nextSection === 'hero'
          ? 'hero-3d-target'
          : nextSection === 'sculptures'
            ? 'sculptures-3d-target'
            : nextSection === 'craft'
              ? 'craft-3d-target'
              : null;

      if (targetId) {
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          const rect = targetEl.getBoundingClientRect();
          const vw = window.innerWidth || 1;
          const vh = window.innerHeight || 1;
          const centerX = rect.left + rect.width * 0.5;
          const centerY = rect.top + rect.height * 0.5;

          storyStateRef.current.targetNdcX = (centerX / vw) * 2 - 1;
          storyStateRef.current.targetNdcY = -(centerY / vh) * 2 + 1;
          storyStateRef.current.targetWidthRatio = rect.width / vw;
          storyStateRef.current.targetHeightRatio = rect.height / vh;
          storyStateRef.current.hasMeasuredTarget = true;
        }
      }

      // Inside Chapter 02, activate whichever sculpture beat is closest to the visible reading focus
      // (50% on desktop split-view; 74% on mobile where the sticky 3D stage fills the upper half)
      if (nextSection === 'sculptures') {
        const focusY =
          window.innerWidth <= 900
            ? window.innerHeight * 0.74
            : window.innerHeight * 0.5;
        let closestIdx = 0;
        let closestDist = Infinity;
        beatRefs.current.forEach((el, idx) => {
          if (!el) return;
          const rect = el.getBoundingClientRect();
          const beatCenter = rect.top + rect.height * 0.5;
          const dist = Math.abs(beatCenter - focusY);
          if (dist < closestDist) {
            closestDist = dist;
            closestIdx = idx;
          }
        });
        setActiveSculptureIndex(closestIdx);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleBeginStory = useCallback(() => {
    document.getElementById('sculptures')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleJumpToBeat = useCallback((idx) => {
    setActiveSculptureIndex(idx);
    const blockMode = window.innerWidth <= 900 ? 'start' : 'center';
    beatRefs.current[idx]?.scrollIntoView({ behavior: 'smooth', block: blockMode });
  }, []);

  const handleResetStudioRotation = useCallback(() => {
    storyStateRef.current.dragRotX = 0.08;
    storyStateRef.current.dragRotY = 0;
  }, []);

  const handleInquireFromInspector = useCallback((pieceTitle) => {
    setInquiryPiece(pieceTitle);
    setInspectedSculpture(null);
    setTimeout(() => {
      document.getElementById('atelier')?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  }, []);

  const handleIntroRevealStart = useCallback(() => {
    setHeroRevealed(true);
    setHeroRevealKey((k) => k + 1);
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHeroRevealed(false);
    setIntroKey((k) => k + 1);
  }, []);

  // Hide the floating scroll canvas cleanly during Lookbook, Atelier footer, or when the 3D Modal is open
  const hideMainCanvas =
    activeSection === 'lookbook' ||
    activeSection === 'atelier' ||
    Boolean(inspectedSculpture);

  return (
    <>
      {/* Dramatic Luxury Opening Curtain ("BOOM" Entrance) */}
      <IntroCurtain
        introKey={introKey}
        onRevealStart={handleIntroRevealStart}
      />

      {/* Continuous Fixed 3D WebGL Stage (Chapters 01 -> 02 -> 03) */}
      <JewelleryCanvas
        finish={activeFinish}
        storyStateRef={storyStateRef}
        activeSculptureIndex={activeSculptureIndex}
        studioPieceIndex={studioPieceIndex}
        isHidden={hideMainCanvas}
        heroRevealKey={heroRevealKey}
      />

      {/* Sticky Editorial Navigation */}
      <Navbar activeSection={activeSection} />

      <main>
        {/* Chapter 01 — Hero Reveal */}
        <HeroChapter
          scrollPercent={scrollPercent}
          angleReadout={angleReadout}
          onBeginStory={handleBeginStory}
          heroRevealKey={heroRevealKey}
          heroRevealed={heroRevealed}
          onReplayIntro={handleReplayIntro}
          storyStateRef={storyStateRef}
        />

        {/* Chapter 02 — Scroll-Driven Four Sculptures Story */}
        <SculpturesChapter
          activeSculptureIndex={activeSculptureIndex}
          beatRefs={beatRefs}
          onJumpToBeat={handleJumpToBeat}
          onInspectPiece={setInspectedSculpture}
        />

        {/* Chapter 03 — 18k Gold Craft & Interactive Finish Switcher */}
        <CraftChapter
          activeFinish={activeFinish}
          onSelectFinish={setFinishId}
          studioPieceIndex={studioPieceIndex}
          onSelectStudioPiece={setStudioPieceIndex}
          storyStateRef={storyStateRef}
          onResetRotation={handleResetStudioRotation}
        />

        {/* Chapter 04 — Curated 4-Piece Lookbook */}
        <LookbookChapter onInspectPiece={setInspectedSculpture} />
      </main>

      {/* Chapter 05 — Private Atelier Inquiry Footer */}
      <AtelierFooter preselectedPiece={inquiryPiece} />

      {/* Interactive 360° 3D Studio Inspector Modal */}
      <InspectorModal
        sculpture={inspectedSculpture}
        finish={activeFinish}
        onSelectFinish={setFinishId}
        onClose={() => setInspectedSculpture(null)}
        onInquirePiece={handleInquireFromInspector}
      />
    </>
  );
}
