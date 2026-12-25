import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface FloatingParticlesProps {
  isLowPower: boolean;
  reducedMotion: boolean;
}

export function FloatingParticles({ isLowPower, reducedMotion }: FloatingParticlesProps) {
  const pointsRef = useRef<THREE.Points>(null);

  const count = isLowPower ? 140 : 320;

  const { geometry, basePositions } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const base = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const violet = new THREE.Color('#c084fc');
    const indigo = new THREE.Color('#818cf8');
    const cyan = new THREE.Color('#38bdf8');

    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 17.13 + 0.5) * 43758.5453;
      const s2 = Math.sin(i * 63.71 + 1.9) * 24634.6345;
      const s3 = Math.sin(i * 91.37 + 2.3) * 19283.4123;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);

      const x = (r1 - 0.5) * 44;
      const y = 0.6 + r2 * 11.5;
      const z = (r3 - 0.5) * 42 - 6;

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      base[i * 3] = x;
      base[i * 3 + 1] = y;
      base[i * 3 + 2] = z;

      const palette = i % 3 === 0 ? cyan : i % 2 === 0 ? violet : indigo;
      colors[i * 3] = palette.r;
      colors[i * 3 + 1] = palette.g;
      colors[i * 3 + 2] = palette.b;
    }

    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    return { geometry: geom, basePositions: base };
  }, [count]);

  const material = useMemo(
    () =>
      new THREE.PointsMaterial({
        size: 0.16,
        vertexColors: true,
        transparent: true,
        opacity: 0.78,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    [],
  );

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  useFrame(({ clock }) => {
    if (reducedMotion || !pointsRef.current) return;
    const t = clock.getElapsedTime();
    const attr = pointsRef.current.geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < count; i++) {
      const bx = basePositions[i * 3];
      const by = basePositions[i * 3 + 1];
      const bz = basePositions[i * 3 + 2];

      attr.setXYZ(
        i,
        bx + Math.sin(t * 0.35 + i * 0.4) * 0.35,
        by + Math.sin(t * 0.55 + i * 0.7) * 0.45,
        bz + Math.cos(t * 0.3 + i * 0.5) * 0.35,
      );
    }
    attr.needsUpdate = true;
  });

  return <points ref={pointsRef} geometry={geometry} material={material} />;
}
