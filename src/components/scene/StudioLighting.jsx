import React from 'react';
import { Environment } from '@react-three/drei/core/Environment';
import { Lightformer } from '@react-three/drei/core/Lightformer';
import * as THREE from 'three';

/**
 * StudioLighting
 * --------------
 * Real 18k gold looks luminous and editorial when the ENTIRE 360° reflection
 * dome is filled with sunlit warm ivory studio light (no empty black voids!),
 * punctuated by bright silk softboxes and soft warm-bronze contrast ribbons.
 */
export default function StudioLighting() {
  return (
    <>
      {/* Creamy warm gallery ambient base */}
      <ambientLight intensity={0.65} color="#FFF9F0" />

      {/* Sunlit window key directional light */}
      <directionalLight
        position={[5, 8, 6]}
        intensity={1.55}
        color="#FFF6E6"
        castShadow
      />

      {/* Warm champagne rim light */}
      <directionalLight position={[-6, 4, -4]} intensity={1.1} color="#FFE8C2" />

      {/* Soft alabaster floor bounce light */}
      <directionalLight position={[0, -5, 4]} intensity={0.7} color="#F7EFE0" />

      {/* Full-360° Warm Parisian Jewellery Lightbox HDR Environment */}
      <Environment resolution={512} frames={1}>
        {/* Warm ivory studio room dome — eliminates harsh black voids on mirror gold! */}
        <mesh scale={35}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial color="#EFE4CF" side={THREE.BackSide} />
        </mesh>

        {/* Overhead silk diffuser softbox (primary specular highlight ribbon) */}
        <Lightformer
          form="rect"
          intensity={3.6}
          color="#FFFFFF"
          position={[0, 8, 2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={[16, 10, 1]}
        />

        {/* Warm sunlight bounce card (front-left) */}
        <Lightformer
          form="rect"
          intensity={2.8}
          color="#FFF2D6"
          position={[-8, 3, 5]}
          rotation={[0, Math.PI / 3, 0]}
          scale={[10, 7, 1]}
        />

        {/* Crisp gallery daylight window (right) */}
        <Lightformer
          form="rect"
          intensity={2.9}
          color="#FFFDF8"
          position={[8, 4, 4]}
          rotation={[0, -Math.PI / 3, 0]}
          scale={[9, 8, 1]}
        />

        {/* Subtle luminous studio ring behind camera to illuminate front-facing bevels */}
        <Lightformer
          form="ring"
          intensity={2.2}
          color="#FFF9EE"
          position={[0, 1.5, 9]}
          rotation={[0, Math.PI, 0]}
          scale={[7, 7, 1]}
        />

        {/* Warm travertine floor bounce */}
        <Lightformer
          form="rect"
          intensity={1.6}
          color="#E8D8BC"
          position={[0, -7, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[20, 20, 1]}
        />

        {/* Soft warm-bronze contrast ribbons (gentle sculpting shadows, never black!) */}
        <Lightformer
          form="rect"
          intensity={0.55}
          color="#8C6D3F"
          position={[-4, -1.5, 6]}
          rotation={[0.2, 0.45, 0]}
          scale={[2.6, 5.5, 1]}
        />
        <Lightformer
          form="rect"
          intensity={0.6}
          color="#7A5E35"
          position={[5, 0.5, -5]}
          rotation={[0, -0.6, 0]}
          scale={[3, 6, 1]}
        />
      </Environment>
    </>
  );
}
