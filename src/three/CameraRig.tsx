import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { getPathPosition } from './islandMath';

interface CameraRigProps {
  targetProgress: number;
  reducedMotion: boolean;
}

export function CameraRig({ targetProgress, reducedMotion }: CameraRigProps) {
  const { camera, size } = useThree();
  const smoothedProgress = useRef(targetProgress);
  const pointer = useRef({ x: 0, y: 0 });
  const smoothedPointer = useRef({ x: 0, y: 0 });
  const lookTarget = useRef(new THREE.Vector3(0, 1.4, 0));

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);

    if (reducedMotion) {
      smoothedProgress.current = targetProgress;
    } else {
      smoothedProgress.current = THREE.MathUtils.lerp(
        smoothedProgress.current,
        targetProgress,
        1 - Math.exp(-5.5 * dt),
      );
      smoothedPointer.current.x = THREE.MathUtils.lerp(
        smoothedPointer.current.x,
        pointer.current.x,
        1 - Math.exp(-4 * dt),
      );
      smoothedPointer.current.y = THREE.MathUtils.lerp(
        smoothedPointer.current.y,
        pointer.current.y,
        1 - Math.exp(-4 * dt),
      );
    }

    const { x, y, z } = getPathPosition(smoothedProgress.current);
    // Pull camera back on narrow/portrait mobile screens so the island fits cleanly
    const aspect = size.width / Math.max(1, size.height);
    const mobileZoomOut = aspect < 1 ? Math.min(1.55, 1 / Math.max(0.55, aspect)) : 1;

    const desiredX = x * 0.55 - 8.5 * mobileZoomOut + smoothedPointer.current.x * 1.4;
    const desiredY = 9.8 * mobileZoomOut - smoothedPointer.current.y * 0.8;
    const desiredZ = z * 0.55 + 18.5 * mobileZoomOut;

    camera.position.set(desiredX, desiredY, desiredZ);
    lookTarget.current.set(x * 0.65, y + 1.1, z * 0.65);
    camera.lookAt(lookTarget.current);
  });

  return null;
}
