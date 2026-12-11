import React, { useMemo } from 'react';
import * as THREE from 'three';

/**
 * Custom 3D Curve for one braided helical strand spiraling around an open hoop arc.
 */
class BraidedHoopCurve extends THREE.Curve {
  constructor(strandPhase, majorRadius = 0.84, helixRadius = 0.092, twists = 3.5) {
    super();
    this.strandPhase = strandPhase;
    this.majorRadius = majorRadius;
    this.helixRadius = helixRadius;
    this.twists = twists;
  }

  getPoint(t, optionalTarget = new THREE.Vector3()) {
    // Open hoop spans 304 degrees, leaving a crisp opening at the top for the ear post
    const startAngle = Math.PI * 0.65;
    const sweep = Math.PI * 1.7;
    const theta = startAngle + sweep * t;

    // Taper helix amplitude slightly at the very ends so strands gather cleanly into the hinge
    const endPinch = Math.sin(t * Math.PI);
    const localHelix = this.helixRadius * (0.38 + 0.62 * Math.pow(endPinch, 0.45));

    const phi = t * Math.PI * 2 * this.twists + this.strandPhase;

    // Local radial and axial offsets
    const radialOffset = Math.cos(phi) * localHelix;
    const zOffset = Math.sin(phi) * localHelix;

    const r = this.majorRadius + radialOffset;
    return optionalTarget.set(Math.cos(theta) * r, Math.sin(theta) * r, zOffset);
  }
}

/**
 * Single sculptural twisted hoop earring built from 3 intertwined gold strands
 * plus a refined hinge collar and curved ear post.
 */
function SingleTwistedHoop({ finish, position = [0, 0, 0], rotation = [0, 0, 0], scale = 1 }) {
  const strands = useMemo(() => {
    return [0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((phase) => {
      const curve = new BraidedHoopCurve(phase);
      return new THREE.TubeGeometry(curve, 140, 0.095, 20, false);
    });
  }, []);

  // End-cap points where the 3 braided strands gather cleanly
  const startCapPos = useMemo(() => {
    const a = Math.PI * 0.65;
    return [Math.cos(a) * 0.84, Math.sin(a) * 0.84, 0];
  }, []);

  const endCapPos = useMemo(() => {
    const a = Math.PI * 0.65 + Math.PI * 1.7;
    return [Math.cos(a) * 0.84, Math.sin(a) * 0.84, 0];
  }, []);

  const materialProps = {
    color: finish.color,
    metalness: finish.metalness,
    roughness: finish.roughness,
    clearcoat: finish.clearcoat,
    clearcoatRoughness: finish.clearcoatRoughness,
    envMapIntensity: finish.envMapIntensity,
  };

  return (
    <group position={position} rotation={rotation} scale={scale}>
      {/* Three intertwined sculpted gold ribbons */}
      {strands.map((geo, idx) => (
        <mesh key={idx} geometry={geo} castShadow receiveShadow>
          <meshPhysicalMaterial {...materialProps} />
        </mesh>
      ))}

      {/* Solid gold gathering caps at both hoop terminals */}
      <mesh position={startCapPos} castShadow>
        <sphereGeometry args={[0.132, 24, 24]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
      <mesh position={endCapPos} castShadow>
        <sphereGeometry args={[0.132, 24, 24]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Delicate hinged post arching cleanly across the top opening */}
      <mesh position={[0, 0.86, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.028, 0.028, 0.72, 16]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>

      {/* Precision hinge clasp tab */}
      <mesh position={[0.35, 0.78, 0]} rotation={[0, 0, -0.45]}>
        <cylinderGeometry args={[0.095, 0.095, 0.045, 24]} />
        <meshPhysicalMaterial {...materialProps} />
      </mesh>
    </group>
  );
}

export default function TwistedHoops({ finish }) {
  return (
    <group rotation={[0.12, -0.28, 0.04]} scale={0.96}>
      {/* Foreground sculptural hoop */}
      <SingleTwistedHoop
        finish={finish}
        position={[-0.46, 0.04, 0.24]}
        rotation={[0.08, 0.42, 0.06]}
      />
      {/* Companion hoop staged slightly behind at an editorial gallery angle */}
      <SingleTwistedHoop
        finish={finish}
        position={[0.56, -0.06, -0.26]}
        rotation={[-0.08, -0.52, -0.09]}
      />
    </group>
  );
}
