import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { getPathPosition } from './islandMath';

interface CyclistProps {
  targetProgress: number;
  reducedMotion: boolean;
}

export function Cyclist({ targetProgress, reducedMotion }: CyclistProps) {
  const groupRef = useRef<THREE.Group>(null);
  const frontWheelRef = useRef<THREE.Mesh>(null);
  const backWheelRef = useRef<THREE.Mesh>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const currentProgress = useRef(targetProgress);
  const pedalPhase = useRef(0);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const prev = currentProgress.current;

    if (reducedMotion) {
      currentProgress.current = targetProgress;
    } else {
      currentProgress.current = THREE.MathUtils.lerp(prev, targetProgress, 1 - Math.exp(-7 * dt));
    }

    const p = currentProgress.current;
    const { x, y, z, heading } = getPathPosition(p);

    if (groupRef.current) {
      groupRef.current.position.set(x, y + 0.05, z);
      groupRef.current.rotation.set(0, heading, 0);
    }

    const speed = (p - prev) * 45;
    pedalPhase.current += speed * 1.4;

    if (frontWheelRef.current && backWheelRef.current) {
      frontWheelRef.current.rotation.z -= speed;
      backWheelRef.current.rotation.z -= speed;
    }

    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(pedalPhase.current) * 0.45;
      rightLegRef.current.rotation.x = -Math.sin(pedalPhase.current) * 0.45;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Back Wheel */}
      <mesh ref={backWheelRef} position={[0, 0.28, 0.44]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.26, 0.045, 8, 16]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} />
      </mesh>
      {/* Front Wheel */}
      <mesh ref={frontWheelRef} position={[0, 0.28, -0.44]} rotation={[0, Math.PI / 2, 0]} castShadow>
        <torusGeometry args={[0.26, 0.045, 8, 16]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} />
      </mesh>

      {/* Bike Frame & Seat */}
      <mesh position={[0, 0.46, 0]} rotation={[0.12, 0, 0]} castShadow>
        <boxGeometry args={[0.06, 0.08, 0.88]} />
        <meshStandardMaterial color="#fb7185" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.62, 0.18]} castShadow>
        <boxGeometry args={[0.14, 0.06, 0.2]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} />
      </mesh>
      {/* Handlebars */}
      <mesh position={[0, 0.74, -0.34]} castShadow>
        <boxGeometry args={[0.42, 0.05, 0.05]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.4} />
      </mesh>

      {/* Human Rider — Legs (pedaling) */}
      <group ref={leftLegRef} position={[-0.1, 0.62, 0.12]}>
        <mesh position={[0, -0.18, -0.04]} rotation={[0.2, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 0.34, 0.09]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
      </group>
      <group ref={rightLegRef} position={[0.1, 0.62, 0.12]}>
        <mesh position={[0, -0.18, -0.04]} rotation={[-0.2, 0, 0]} castShadow>
          <boxGeometry args={[0.09, 0.34, 0.09]} />
          <meshStandardMaterial color="#1e293b" roughness={0.8} />
        </mesh>
      </group>

      {/* Human Rider — Torso */}
      <mesh position={[0, 0.84, 0.08]} rotation={[-0.35, 0, 0]} castShadow>
        <boxGeometry args={[0.28, 0.42, 0.18]} />
        <meshStandardMaterial color="#f97316" roughness={0.7} />
      </mesh>

      {/* Human Rider — Arms reaching to handlebars */}
      <mesh position={[-0.16, 0.84, -0.14]} rotation={[0.95, 0, 0]} castShadow>
        <boxGeometry args={[0.07, 0.36, 0.07]} />
        <meshStandardMaterial color="#fbd3b6" roughness={0.7} />
      </mesh>
      <mesh position={[0.16, 0.84, -0.14]} rotation={[0.95, 0, 0]} castShadow>
        <boxGeometry args={[0.07, 0.36, 0.07]} />
        <meshStandardMaterial color="#fbd3b6" roughness={0.7} />
      </mesh>

      {/* Human Rider — Head & Helmet */}
      <mesh position={[0, 1.15, -0.06]} castShadow>
        <sphereGeometry args={[0.13, 12, 12]} />
        <meshStandardMaterial color="#fbd3b6" roughness={0.65} />
      </mesh>
      <mesh position={[0, 1.21, -0.06]} castShadow>
        <sphereGeometry args={[0.14, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color="#38bdf8" roughness={0.5} />
      </mesh>
    </group>
  );
}
