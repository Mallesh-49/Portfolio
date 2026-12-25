import { useEffect, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getIslandHeight, getPathXZ, PATH_WIDTH } from './islandMath';

export function StylizedTerrain({ pathProgress }: { pathProgress: number }) {
  const pathGeoRef = useRef<THREE.BufferGeometry>(null);
  const smoothedReveal = useRef(Math.min(1, pathProgress + 0.08));
  const islandGeometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(46, 46, 68, 68);
    geo.rotateX(-Math.PI / 2);

    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const z = pos.getZ(i);
      pos.setY(i, getIslandHeight(x, z));
    }

    geo.computeVertexNormals();
    return geo;
  }, []);

  const pathGeometry = useMemo(() => {
    const segments = 120;
    const halfW = PATH_WIDTH * 0.5;

    const positions: number[] = [];
    const indices: number[] = [];

    for (let i = 0; i <= segments; i++) {
      const t = i / segments;
      const { x, z } = getPathXZ(t);

      const eps = 0.005;
      const pNext = getPathXZ(Math.min(1, t + eps));
      const pPrev = getPathXZ(Math.max(0, t - eps));
      const tx = pNext.x - pPrev.x;
      const tz = pNext.z - pPrev.z;
      const len = Math.hypot(tx, tz) || 1;
      // Normal perpendicular to tangent
      const nx = -tz / len;
      const nz = tx / len;

      const lx = x + nx * halfW;
      const lz = z + nz * halfW;
      const ly = getIslandHeight(lx, lz) + 0.045;

      const rx = x - nx * halfW;
      const rz = z - nz * halfW;
      const ry = getIslandHeight(rx, rz) + 0.045;

      positions.push(lx, ly, lz, rx, ry, rz);

      if (i < segments) {
        const base = i * 2;
        indices.push(base, base + 1, base + 2);
        indices.push(base + 1, base + 3, base + 2);
      }
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const flowerDots = useMemo(() => {
    const dots: Array<{ pos: [number, number, number]; scale: number }> = [];
    for (let i = 0; i < 140; i++) {
      const seed1 = Math.sin(i * 12.9898) * 43758.5453;
      const seed2 = Math.sin(i * 78.233) * 43758.5453;
      const r1 = seed1 - Math.floor(seed1);
      const r2 = seed2 - Math.floor(seed2);

      const angle = r1 * Math.PI * 2;
      const radius = 2.5 + r2 * 15.2;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      const y = getIslandHeight(x, z);
      if (y < 0.15) continue;

      dots.push({
        pos: [x, y + 0.05, z],
        scale: 0.06 + (i % 3) * 0.025,
      });
    }
    return dots;
  }, []);

  useFrame((_, delta) => {
    if (!pathGeoRef.current) return;
    const targetReveal = Math.min(1, Math.max(0.08, pathProgress + 0.08));
    smoothedReveal.current = THREE.MathUtils.lerp(
      smoothedReveal.current,
      targetReveal,
      1 - Math.exp(-6 * Math.min(delta, 0.05)),
    );
    const totalIndices = 120 * 6;
    const count = Math.floor((smoothedReveal.current * totalIndices) / 6) * 6;
    pathGeoRef.current.setDrawRange(0, Math.max(6, count));
  });

  useEffect(() => {
    return () => {
      islandGeometry.dispose();
      pathGeometry.dispose();
    };
  }, [islandGeometry, pathGeometry]);

  return (
    <group>
      {/* Main low-poly purple island */}
      <mesh geometry={islandGeometry} receiveShadow castShadow>
        <meshStandardMaterial
          color="#6c5ce7"
          roughness={0.88}
          metalness={0.04}
          flatShading
        />
      </mesh>

      {/* Open winding lighter-purple journey road (reveals as you drag) */}
      <mesh receiveShadow>
        <primitive object={pathGeometry} ref={pathGeoRef} attach="geometry" />
        <meshStandardMaterial
          color="#9586ff"
          roughness={0.9}
          metalness={0.02}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Tiny white/lavender ground dots */}
      {flowerDots.map((dot, idx) => (
        <mesh key={idx} position={dot.pos} scale={dot.scale}>
          <dodecahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color="#f1edff" roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}
