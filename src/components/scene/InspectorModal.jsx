import React, { Suspense, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei/core/ContactShadows';
import { Float } from '@react-three/drei/core/Float';
import { OrbitControls } from '@react-three/drei/core/OrbitControls';
import * as THREE from 'three';

import StudioLighting from './StudioLighting';
import ArchitecturalCuff from './sculptures/ArchitecturalCuff';
import MonolithSignet from './sculptures/MonolithSignet';
import TwistedHoops from './sculptures/TwistedHoops';
import FlutedMedallion from './sculptures/FlutedMedallion';
import { FINISH_LIST } from '../../data/sculptures';

const SCULPTURE_COMPONENTS = {
  cuff: ArchitecturalCuff,
  signet: MonolithSignet,
  hoops: TwistedHoops,
  medallion: FlutedMedallion,
};

/**
 * InspectorModal
 * --------------
 * Opens when a visitor clicks "View in 3D ->" on any Lookbook card or sculpture beat.
 * Gives full 360° OrbitControls inspection, zoom, and live finish switching.
 */
export default function InspectorModal({
  sculpture,
  finish,
  onSelectFinish,
  onClose,
  onInquirePiece,
}) {
  // Close cleanly on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!sculpture) return null;

  const ActiveSculpture = SCULPTURE_COMPONENTS[sculpture.id] || ArchitecturalCuff;

  return (
    <div
      className="inspector-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`3D Studio Inspector — ${sculpture.title}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="inspector-modal">
        {/* Left interactive 3D studio pane */}
        <div className="inspector-canvas-pane">
          <button
            type="button"
            className="inspector-close"
            onClick={onClose}
          >
            ✕ Close Studio
          </button>

          <Canvas
            shadows
            dpr={[1, 2]}
            camera={{ position: [0, 0.25, 6.2], fov: 35 }}
            gl={{
              antialias: true,
              alpha: true,
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.1,
            }}
          >
            <Suspense fallback={null}>
              <StudioLighting />
              <Float speed={1.4} rotationIntensity={0.14} floatIntensity={0.18}>
                <group scale={0.86} position={[0, -0.06, 0]}>
                  <ActiveSculpture finish={finish} />
                </group>
              </Float>
              <ContactShadows
                position={[0, -1.45, 0]}
                opacity={0.32}
                scale={4.8}
                blur={2.2}
                far={4}
                color="#4B3E2E"
              />
              <OrbitControls
                enablePan={false}
                minDistance={3.6}
                maxDistance={8.5}
                autoRotate
                autoRotateSpeed={1.15}
              />
            </Suspense>
          </Canvas>

          <div className="inspector-drag-pill">
            ⟲ Drag to rotate 360° · Scroll to zoom
          </div>
        </div>

        {/* Right details & live finish switcher */}
        <div className="inspector-details-pane">
          <div>
            <p className="eyebrow">3D STUDIO INSPECTOR — PIECE {sculpture.number}</p>
            <h3 className="display-serif inspector-title">{sculpture.title}</h3>
            <p className="inspector-desc">{sculpture.description}</p>

            <div className="inspector-specs">
              <div>
                <div className="inspector-spec-label">Weight</div>
                <div className="inspector-spec-val">{sculpture.weight}</div>
              </div>
              <div>
                <div className="inspector-spec-label">Metal Purity</div>
                <div className="inspector-spec-val">{finish.purity}</div>
              </div>
              <div>
                <div className="inspector-spec-label">Selected Finish</div>
                <div className="inspector-spec-val">{finish.label}</div>
              </div>
              <div>
                <div className="inspector-spec-label">Dimensions</div>
                <div className="inspector-spec-val">{sculpture.dimensions}</div>
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <div
                className="inspector-spec-label"
                style={{ marginBottom: '10px' }}
              >
                Switch Metal Finish Live
              </div>
              <div className="finish-swatches">
                {FINISH_LIST.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`finish-swatch-btn ${finish.id === item.id ? 'is-active' : ''}`}
                    onClick={() => onSelectFinish(item.id)}
                  >
                    <span className="finish-orb-ring">
                      <span
                        className="finish-orb"
                        style={{ background: item.swatchGradient }}
                      />
                    </span>
                    <span className="finish-label">{item.shortLabel}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="inspector-inquire-btn"
            onClick={() => onInquirePiece(sculpture.shortTitle)}
          >
            Inquire About This Piece →
          </button>
        </div>
      </div>
    </div>
  );
}
