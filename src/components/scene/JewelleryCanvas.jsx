import React, { Component, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';

import StudioLighting from './StudioLighting';
import ScrollStage from './ScrollStage';

/**
 * Simple React ErrorBoundary so if a browser has WebGL disabled,
 * the editorial website still stays clean and readable.
 */
class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return null;
    }
    return this.props.children;
  }
}

export default function JewelleryCanvas({
  finish,
  storyStateRef,
  activeSculptureIndex,
  studioPieceIndex,
  isHidden,
  heroRevealKey,
}) {
  return (
    <div
      className={`webgl-stage-layer ${isHidden ? 'is-hidden' : ''}`}
      aria-hidden="true"
    >
      <WebGLErrorBoundary>
        <Canvas
          shadows
          dpr={[1, 2]}
          camera={{ position: [0, 0.3, 6.2], fov: 34 }}
          gl={{
            antialias: true,
            alpha: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.08,
          }}
        >
          <Suspense fallback={null}>
            <StudioLighting />
            <ScrollStage
              finish={finish}
              storyStateRef={storyStateRef}
              activeSculptureIndex={activeSculptureIndex}
              studioPieceIndex={studioPieceIndex}
              heroRevealKey={heroRevealKey}
            />
          </Suspense>
        </Canvas>
      </WebGLErrorBoundary>
    </div>
  );
}
