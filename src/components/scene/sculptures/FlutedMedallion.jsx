import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Generates one side of the 36-ray sun-fluted medallion relief disc.
 * High angular resolution ensures crisp, architectural light refraction along each flute.
 */
function createSunrayDiscGeometry(side = 1) {
  const angleSteps = 288; // 8 vertices per flute x 36 flutes = ultra crisp ridges
  const ringSteps = 24;
  const innerR = 0.34;
  const outerR = 1.04;
  const rayCount = 36;

  const positions = [];
  const uvs = [];
  const indices = [];

  for (let rIdx = 0; rIdx <= ringSteps; rIdx++) {
    const u = rIdx / ringSteps;
    const radius = innerR + (outerR - innerR) * u;

    // Smoothly rise flutes out of the central collar and tuck gently into outer bezel
    const envelope = Math.sin(u * Math.PI);
    const baseDepth = 0.065;

    for (let aIdx = 0; aIdx <= angleSteps; aIdx++) {
      const v = aIdx / angleSteps;
      const theta = v * Math.PI * 2;

      // Sculpted radial sun-ray wave (sharp peaks, soft gleaming valleys)
      const rayWave = 0.5 + 0.5 * Math.cos(theta * rayCount);
      const sculptedRidge = Math.pow(rayWave, 1.35) * 0.056 * Math.pow(envelope, 0.55);

      const z = side * (baseDepth + sculptedRidge);
      const x = Math.cos(theta) * radius;
      const y = Math.sin(theta) * radius;

      positions.push(x, y, z);
      uvs.push(u, v);
    }
  }

  const stride = angleSteps + 1;
  for (let r = 0; r < ringSteps; r++) {
    for (let a = 0; a < angleSteps; a++) {
      const i0 = r * stride + a;
      const i1 = (r + 1) * stride + a;
      const i2 = (r + 1) * stride + (a + 1);
      const i3 = r * stride + (a + 1);

      if (side > 0) {
        indices.push(i0, i1, i3);
        indices.push(i1, i2, i3);
      } else {
        indices.push(i0, i3, i1);
        indices.push(i1, i3, i2);
      }
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

export default function FlutedMedallion({ finish }) {
  const frontRelief = useMemo(() => createSunrayDiscGeometry(1), []);
  const backRelief = useMemo(() => createSunrayDiscGeometry(-1), []);

  const materialProps = {
    color: finish.color,
    metalness: finish.metalness,
    roughness: finish.roughness,
    clearcoat: finish.clearcoat,
    clearcoatRoughness: finish.clearcoatRoughness,
    envMapIntensity: finish.envMapIntensity,
  };

  return (
    <group rotation={[0.14, -0.32, 0.04]} position={[0, -0.1, 0]} scale={1.04}>
      {/* Front & back 36-ray fluted sunburst relief faces */}
      <mesh geometry={frontRelief} castShadow receiveShadow>
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
      <mesh geometry={backRelief} castShadow receiveShadow>
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Mirror-burnished outer bevel bezel */}
      <mesh castShadow receiveShadow>
        <torusGeometry args={[1.04, 0.072, 24, 96]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Recessed inner framing collar */}
      <mesh position={[0, 0, 0.068]}>
        <torusGeometry args={[0.34, 0.028, 16, 64]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
      <mesh position={[0, 0, -0.068]}>
        <torusGeometry args={[0.34, 0.028, 16, 64]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Smooth burnished central dome coin */}
      <mesh rotation={[Math.PI / 2, 0, 0]} castShadow>
        <cylinderGeometry args={[0.32, 0.32, 0.165, 48]} />
        <meshPhysicalMaterial
          {...materialProps}
          roughness={Math.max(0.08, finish.roughness - 0.04)}
        />
      </mesh>

      {/* Architectural sculptural bail ring at crown */}
      <mesh position={[0, 1.24, 0]} rotation={[0, Math.PI / 2, 0]} scale={[1, 1.3, 1]} castShadow>
        <torusGeometry args={[0.15, 0.042, 18, 48]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Small connecting jump ring */}
      <mesh position={[0, 1.09, 0]}>
        <torusGeometry args={[0.075, 0.026, 14, 32]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Delicate sweeping gold collar chain arc */}
      <mesh position={[0, 2.25, -0.02]} rotation={[0.05, 0, Math.PI * 1.15]}>
        <torusGeometry args={[0.96, 0.022, 12, 72, Math.PI * 0.7]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
    </group>
  );
}
