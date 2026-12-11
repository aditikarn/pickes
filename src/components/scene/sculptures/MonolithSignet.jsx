import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Generates the flared architectural solid-gold shank of the Monolith Signet.
 * Inner ring opening stays circular and comfortable while the outer profile
 * widens boldly toward the top bezel crown.
 */
function createSignetBandGeometry() {
  const uSteps = 128; // Around the finger circle
  const vSteps = 40;  // Cross-section perimeter

  const innerRadius = 0.72;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let i = 0; i <= uSteps; i++) {
    const u = i / uSteps;
    const theta = u * Math.PI * 2; // theta = PI/2 is top crown

    // Smooth crown factor: 1.0 at top (PI/2), 0.0 at bottom (-PI/2)
    const crownFactor = Math.pow(0.5 + 0.5 * Math.sin(theta), 1.65);

    // Band flares both in radial thickness and axial width toward the crown
    const radialThickness = 0.145 + 0.34 * crownFactor;
    const halfWidth = 0.175 + 0.31 * crownFactor;

    const cosTh = Math.cos(theta);
    const sinTh = Math.sin(theta);

    for (let j = 0; j <= vSteps; j++) {
      const v = j / vSteps;
      const phi = v * Math.PI * 2;

      const c = Math.cos(phi);
      const s = Math.sin(phi);

      // Architectural chamfered cushion profile on the outside, smooth curve inside
      const power = c > 0 ? 0.62 : 0.85;
      const rOffset = (0.5 + 0.5 * Math.sign(c) * Math.pow(Math.abs(c), power)) * radialThickness;
      const zOffset = Math.sign(s) * Math.pow(Math.abs(s), 0.66) * halfWidth;

      // Subtle architectural shoulder flattening right beneath the octagonal table
      const r = innerRadius + rOffset;
      const px = cosTh * r;
      const py = sinTh * r;
      const pz = zOffset;

      positions.push(px, py, pz);
      uvs.push(u, v);
    }
  }

  const stride = vSteps + 1;
  for (let i = 0; i < uSteps; i++) {
    for (let j = 0; j < vSteps; j++) {
      const a = i * stride + j;
      const b = (i + 1) * stride + j;
      const c = (i + 1) * stride + (j + 1);
      const d = i * stride + (j + 1);
      // Right-handed outward winding: (du) x (dv) = (+Y) x (+Z) = +X outward
      indices.push(a, b, d);
      indices.push(b, c, d);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

/**
 * Generates the architectural beveled octagonal cushion face plate for the Monolith Signet.
 */
function createOctagonTableGeometry() {
  const shape = new THREE.Shape();
  const w = 0.42; // Half-width along ring tangent
  const h = 0.38; // Half-depth across finger
  const cut = 0.13; // Architectural corner bevel chamfer

  shape.moveTo(-w + cut, -h);
  shape.lineTo(w - cut, -h);
  shape.lineTo(w, -h + cut);
  shape.lineTo(w, h - cut);
  shape.lineTo(w - cut, h);
  shape.lineTo(-w + cut, h);
  shape.lineTo(-w, h - cut);
  shape.lineTo(-w, -h + cut);
  shape.closePath();

  const extrudeSettings = {
    depth: 0.14,
    bevelEnabled: true,
    bevelSegments: 4,
    steps: 1,
    bevelSize: 0.125,
    bevelThickness: 0.12,
  };

  const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
  // Rotate so the flat octagonal face points upward along +Y
  geo.rotateX(-Math.PI / 2);
  geo.center();
  geo.computeVertexNormals();
  return geo;
}

export default function MonolithSignet({ finish }) {
  const bandGeometry = useMemo(() => createSignetBandGeometry(), []);
  const tableGeometry = useMemo(() => createOctagonTableGeometry(), []);

  return (
    <group rotation={[0.48, -0.58, 0.24]} scale={1.06}>
      {/* Sculpted flared ring shank */}
      <mesh geometry={bandGeometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={finish.color}
          metalness={finish.metalness}
          roughness={finish.roughness}
          clearcoat={finish.clearcoat}
          clearcoatRoughness={finish.clearcoatRoughness}
          envMapIntensity={finish.envMapIntensity}
        />
      </mesh>

      {/* Architectural beveled octagonal top crown */}
      <mesh
        geometry={tableGeometry}
        position={[0, 1.07, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={finish.color}
          metalness={finish.metalness}
          roughness={Math.max(0.08, finish.roughness - 0.03)}
          clearcoat={finish.clearcoat + 0.1}
          clearcoatRoughness={0.08}
          envMapIntensity={finish.envMapIntensity * 1.06}
        />
      </mesh>
    </group>
  );
}
