import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Generates a smooth, solid-cast sculptural Möbius-twisted open 18k gold cuff.
 * Uses parametric lofting along an open oval wrist curve with rounded end caps.
 */
function createTwistedCuffGeometry() {
  const uSteps = 168; // Smoothness along the cuff arc
  const vSteps = 44;  // Smoothness around the ribbon cross-section

  const startAngle = -Math.PI * 0.78;
  const endAngle = Math.PI * 0.78;

  const positions = [];
  const uvs = [];
  const indices = [];

  // Helper returning point + orthonormal frame along the wrist curve
  const getCenterPoint = (t) => {
    const theta = startAngle + (endAngle - startAngle) * t;
    const rx = 1.24;
    const rz = 0.98;
    // Gentle sculptural wave along the Y axis
    const y = Math.sin(t * Math.PI * 2) * 0.08 + Math.sin(t * Math.PI) * 0.05;
    return new THREE.Vector3(Math.sin(theta) * rx, y, Math.cos(theta) * rz);
  };

  for (let i = 0; i <= uSteps; i++) {
    const u = i / uSteps;
    const center = getCenterPoint(u);

    // Numerical tangent via central difference
    const eps = 0.002;
    const pPrev = getCenterPoint(Math.max(0, u - eps));
    const pNext = getCenterPoint(Math.min(1, u + eps));
    const tangent = new THREE.Vector3().subVectors(pNext, pPrev).normalize();

    // Upward reference vector -> build clean orthonormal frame
    const up = new THREE.Vector3(0, 1, 0);
    const radial = new THREE.Vector3().crossVectors(up, tangent).normalize();
    const binormal = new THREE.Vector3().crossVectors(tangent, radial).normalize();

    // Smooth dome taper right at the very tips (first & last 4%) for solid cast ends
    let endScale = 1.0;
    const capZone = 0.045;
    if (u < capZone) {
      const k = u / capZone;
      endScale = Math.sqrt(Math.max(0.0001, 1 - Math.pow(1 - k, 2)));
    } else if (u > 1 - capZone) {
      const k = (1 - u) / capZone;
      endScale = Math.sqrt(Math.max(0.0001, 1 - Math.pow(1 - k, 2)));
    }

    // Ribbon swells gently toward the top crest
    const swell = Math.sin(u * Math.PI);
    const halfWidth = (0.21 + 0.085 * swell) * endScale;
    const halfThick = (0.072 + 0.028 * swell) * endScale;

    // Fluid Möbius-like twist across the central arch
    const twist = Math.sin(u * Math.PI) * Math.PI * 0.95 + (u - 0.5) * 0.35;
    const cosT = Math.cos(twist);
    const sinT = Math.sin(twist);

    for (let j = 0; j <= vSteps; j++) {
      const v = j / vSteps;
      const phi = v * Math.PI * 2;

      // Squircle / cushion profile (softer than a sharp rectangle, bolder than a wire)
      const c = Math.cos(phi);
      const s = Math.sin(phi);
      const superExp = 0.72;
      const localX = Math.sign(c) * Math.pow(Math.abs(c), superExp) * halfThick;
      const localY = Math.sign(s) * Math.pow(Math.abs(s), superExp) * halfWidth;

      // Apply twist rotation in the cross-section plane
      const rotX = localX * cosT - localY * sinT;
      const rotY = localX * sinT + localY * cosT;

      const px = center.x + radial.x * rotX + binormal.x * rotY;
      const py = center.y + radial.y * rotX + binormal.y * rotY;
      const pz = center.z + radial.z * rotX + binormal.z * rotY;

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
      // Right-handed outward winding: (dv) x (du) = binormal x tangent = +radial
      indices.push(a, d, b);
      indices.push(b, d, c);
    }
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

export default function ArchitecturalCuff({ finish }) {
  const geometry = useMemo(() => createTwistedCuffGeometry(), []);

  return (
    <group rotation={[0.58, 0.34, 0.38]} scale={0.86}>
      <mesh geometry={geometry} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={finish.color}
          metalness={finish.metalness}
          roughness={finish.roughness}
          clearcoat={finish.clearcoat}
          clearcoatRoughness={finish.clearcoatRoughness}
          envMapIntensity={finish.envMapIntensity}
        />
      </mesh>
    </group>
  );
}
