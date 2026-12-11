import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei/core/ContactShadows';
import { Float } from '@react-three/drei/core/Float';
import * as THREE from 'three';

import ArchitecturalCuff from './sculptures/ArchitecturalCuff';
import MonolithSignet from './sculptures/MonolithSignet';
import TwistedHoops from './sculptures/TwistedHoops';
import FlutedMedallion from './sculptures/FlutedMedallion';

/**
 * Compact warm travertine architectural plinth that scales proportionally
 * and rises cleanly INSIDE the Chapter 03 studio viewport on every screen size.
 */
function TravertinePlinth({ visibleAmount, plinthScaleRef }) {
  const plinthRef = useRef();

  useFrame((_, delta) => {
    if (!plinthRef.current) return;
    const damp = Math.min(1, delta * 5.8);
    const s = plinthScaleRef.current;
    const targetY = THREE.MathUtils.lerp(-2.6, -0.92 * s, visibleAmount.current);
    const targetScale = THREE.MathUtils.lerp(0.45 * s, s, visibleAmount.current);
    plinthRef.current.position.y = THREE.MathUtils.lerp(
      plinthRef.current.position.y,
      targetY,
      damp
    );
    plinthRef.current.scale.setScalar(
      THREE.MathUtils.lerp(plinthRef.current.scale.x, targetScale, damp)
    );
    plinthRef.current.visible = plinthRef.current.position.y > -2.4;
  });

  return (
    <group ref={plinthRef} position={[0, -2.6, 0]} rotation={[0.06, 0.42, 0]}>
      {/* Warm travertine stone base */}
      <mesh receiveShadow castShadow>
        <boxGeometry args={[1.68, 0.34, 1.38]} />
        <meshStandardMaterial
          color="#DCD1BE"
          roughness={0.88}
          metalness={0.02}
        />
      </mesh>
      {/* Subtle architectural top bevel slab */}
      <mesh position={[0, 0.19, 0]} receiveShadow>
        <boxGeometry args={[1.56, 0.045, 1.26]} />
        <meshStandardMaterial
          color="#E5DCCB"
          roughness={0.84}
          metalness={0.02}
        />
      </mesh>
    </group>
  );
}

/**
 * ScrollStage
 * -----------
 * Dynamically tracks the live DOM target box of each chapter (#hero-3d-target,
 * #sculptures-3d-target, #craft-3d-target) so every 3D gold sculpture and the
 * travertine plinth align dead-center and scale gracefully across phones,
 * tablets, laptops, and widescreen desktops.
 */
export default function ScrollStage({
  finish,
  storyStateRef,
  activeSculptureIndex,
  studioPieceIndex,
  heroRevealKey,
}) {
  const stageGroupRef = useRef();
  const pieceGroupRef = useRef();
  const pieceWrapperRefs = [useRef(), useRef(), useRef(), useRef()];
  const plinthVisibilityRef = useRef(0);
  const plinthScaleRef = useRef(1);
  // Tracks opening BOOM entrance animation (0 -> 1) synced with IntroCurtain
  const boomProgressRef = useRef(0);
  const lastRevealKeyRef = useRef(heroRevealKey);
  // Cumulative spin offset driven by hovering/clicking the Hero headline
  const blastAngleRef = useRef(0);

  const { viewport } = useThree();

  useFrame((state, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const damp = 1 - Math.exp(-7.2 * delta);
    const elapsed = state.clock.elapsedTime;

    // Reset opening 3D BOOM swirl whenever the intro replays
    if (lastRevealKeyRef.current !== heroRevealKey) {
      lastRevealKeyRef.current = heroRevealKey;
      boomProgressRef.current = 0;
    }
    boomProgressRef.current = Math.min(1, boomProgressRef.current + delta * 1.15);
    const boomEase = 1 - Math.pow(1 - boomProgressRef.current, 4);
    const boomSpinOffset = (1 - boomEase) * Math.PI * 1.35;
    const boomScaleFactor = 0.24 + 0.76 * boomEase;
    const boomZOffset = (1 - boomEase) * -2.1;

    const {
      section,
      scrollYProgress,
      dragRotX,
      dragRotY,
      targetNdcX,
      targetNdcY,
      targetWidthRatio,
      targetHeightRatio,
      hasMeasuredTarget,
    } = storyStateRef.current;

    // Decay live headline-blast shockwave impulse smoothly so the 3D cuff kicks & settles
    const blastVel = storyStateRef.current.blastVelocity || 0;
    const blastPulse = storyStateRef.current.blastPulse || 0;
    blastAngleRef.current += blastVel;
    storyStateRef.current.blastVelocity = blastVel * Math.exp(-4.2 * delta);
    storyStateRef.current.blastPulse = blastPulse * Math.exp(-5.0 * delta);

    // Compute world-space dimensions of the measured DOM target frame
    const boxWorldW = Math.max(1.2, (targetWidthRatio || 0.45) * viewport.width);
    const boxWorldH = Math.max(1.2, (targetHeightRatio || 0.55) * viewport.height);
    const limitingDim = Math.min(boxWorldW, boxWorldH);

    // Clamp stage position softly inside visible frustum so scrolling feels fluid
    const measuredX = hasMeasuredTarget
      ? THREE.MathUtils.clamp(targetNdcX, -0.75, 0.75) * (viewport.width * 0.5)
      : viewport.width * 0.215;
    const measuredY = hasMeasuredTarget
      ? THREE.MathUtils.clamp(targetNdcY, -0.82, 0.82) * (viewport.height * 0.5)
      : 0;

    let targetX = measuredX;
    let targetY = measuredY;
    let targetBaseScale = THREE.MathUtils.clamp(limitingDim * 0.34, 0.38, 0.9);
    let targetPlinth = 0;

    if (section === 'hero') {
      targetBaseScale = THREE.MathUtils.clamp(limitingDim * 0.36, 0.42, 0.9);
      targetPlinth = 0;
    } else if (section === 'sculptures') {
      targetBaseScale = THREE.MathUtils.clamp(limitingDim * 0.29, 0.36, 0.7);
      targetPlinth = 0;
    } else if (section === 'craft') {
      // Lift sculpture gently above the plinth inside the studio viewport
      targetBaseScale = THREE.MathUtils.clamp(limitingDim * 0.28, 0.34, 0.66);
      targetY = measuredY + targetBaseScale * 0.26;
      plinthScaleRef.current = THREE.MathUtils.clamp(limitingDim * 0.38, 0.5, 1.0);
      targetPlinth = 1;
    } else {
      targetY = measuredY + 1.6;
      targetBaseScale = 0.42;
      targetPlinth = 0;
    }

    plinthVisibilityRef.current = THREE.MathUtils.lerp(
      plinthVisibilityRef.current,
      targetPlinth,
      damp
    );

    if (stageGroupRef.current) {
      stageGroupRef.current.position.x = THREE.MathUtils.lerp(
        stageGroupRef.current.position.x,
        targetX,
        damp
      );
      stageGroupRef.current.position.y = THREE.MathUtils.lerp(
        stageGroupRef.current.position.y,
        targetY,
        damp
      );
      stageGroupRef.current.position.z =
        section === 'hero'
          ? boomZOffset
          : THREE.MathUtils.lerp(stageGroupRef.current.position.z, 0, damp);
    }

    // Rotate only the floating sculpture group so the travertine plinth stays grounded
    if (pieceGroupRef.current) {
      const autoSpinY =
        section === 'craft'
          ? elapsed * 0.22 + dragRotY
          : scrollYProgress * Math.PI * 4.8 +
            elapsed * 0.24 +
            (section === 'hero' ? blastAngleRef.current - boomSpinOffset : 0);

      const autoTiltX =
        section === 'craft'
          ? dragRotX
          : Math.sin(scrollYProgress * Math.PI * 4) * 0.16 +
            state.pointer.y * 0.1 +
            (section === 'hero' ? blastPulse * 0.22 : 0);

      const pointerYaw = section === 'craft' ? 0 : state.pointer.x * 0.18;

      pieceGroupRef.current.rotation.y = THREE.MathUtils.lerp(
        pieceGroupRef.current.rotation.y,
        autoSpinY + pointerYaw,
        damp
      );
      pieceGroupRef.current.rotation.x = THREE.MathUtils.lerp(
        pieceGroupRef.current.rotation.x,
        autoTiltX,
        damp
      );
    }

    // Smoothly scale-transition between the 4 sculptures
    const desiredPieceIndex =
      section === 'hero'
        ? 0
        : section === 'craft'
          ? studioPieceIndex
          : activeSculptureIndex;

    pieceWrapperRefs.forEach((ref, idx) => {
      if (!ref.current) return;
      const isSelected = idx === desiredPieceIndex;
      const effectiveScale =
        section === 'hero' && idx === 0
          ? targetBaseScale * boomScaleFactor * (1 + blastPulse * 0.09)
          : targetBaseScale;
      const targetScale = isSelected ? effectiveScale : 0.0001;
      const nextScale = THREE.MathUtils.lerp(ref.current.scale.x, targetScale, damp * 1.45);
      ref.current.scale.setScalar(nextScale);
      ref.current.visible = nextScale > 0.015;

      const targetLocalY = isSelected ? 0 : -0.35;
      ref.current.position.y = THREE.MathUtils.lerp(
        ref.current.position.y,
        targetLocalY,
        damp * 1.25
      );
    });
  });

  return (
    <group ref={stageGroupRef} position={[1.45, 0, 0]}>
      {/* Rotating & gently levitating jewellery sculpture */}
      <group ref={pieceGroupRef}>
        <Float speed={1.5} rotationIntensity={0.12} floatIntensity={0.2}>
          <group ref={pieceWrapperRefs[0]}>
            <ArchitecturalCuff finish={finish} />
          </group>

          <group ref={pieceWrapperRefs[1]} scale={0.0001} visible={false}>
            <MonolithSignet finish={finish} />
          </group>

          <group ref={pieceWrapperRefs[2]} scale={0.0001} visible={false}>
            <TwistedHoops finish={finish} />
          </group>

          <group ref={pieceWrapperRefs[3]} scale={0.0001} visible={false}>
            <FlutedMedallion finish={finish} />
          </group>
        </Float>
      </group>

      {/* Grounded warm travertine stone plinth (rises cleanly during Chapter 03) */}
      <TravertinePlinth
        visibleAmount={plinthVisibilityRef}
        plinthScaleRef={plinthScaleRef}
      />

      {/* Subtle warm editorial studio contact shadow */}
      <ContactShadows
        position={[0, -1.16, 0]}
        opacity={0.28}
        scale={4.4}
        blur={2.4}
        far={3.5}
        color="#4B3E2E"
      />
    </group>
  );
}
