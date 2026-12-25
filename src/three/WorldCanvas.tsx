import { Component, ErrorInfo, ReactNode, Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import * as THREE from 'three';
import { Atmosphere } from './Atmosphere';
import { StylizedTerrain } from './StylizedTerrain';
import { StylizedFloraAndArchitecture } from './StylizedFloraAndArchitecture';
import { Cyclist } from './Cyclist';
import { FloatingParticles } from './FloatingParticles';
import { CameraRig } from './CameraRig';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface WorldCanvasProps {
  pathProgress: number;
  isNight: boolean;
  isLowPower: boolean;
  onSceneReady: () => void;
  onContextLost: () => void;
}

class SceneErrorBoundary extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError(): { hasError: boolean } {
    return { hasError: true };
  }

  componentDidCatch(_error: Error, _info: ErrorInfo) {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function WorldCanvas({
  pathProgress,
  isNight,
  isLowPower,
  onSceneReady,
  onContextLost,
}: WorldCanvasProps) {
  const reducedMotion = useReducedMotion();
  const [failed, setFailed] = useState(false);

  if (failed) {
    return null;
  }

  return (
    <SceneErrorBoundary
      onError={() => {
        setFailed(true);
        onContextLost();
      }}
    >
      <div className="fixed inset-0 z-0 select-none">
        <Canvas
          shadows={!isLowPower}
          dpr={[1, isLowPower ? 1.35 : 2]}
          camera={{ position: [0, 9.2, 26.5], fov: 44, near: 0.1, far: 220 }}
          gl={{
            antialias: true,
            powerPreference: 'high-performance',
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.04,
          }}
          onCreated={({ gl }) => {
            gl.domElement.addEventListener('webglcontextlost', (e) => {
              e.preventDefault();
              setFailed(true);
              onContextLost();
            });
            onSceneReady();
          }}
        >
          <Suspense fallback={null}>
            <Atmosphere isNight={isNight} isLowPower={isLowPower} />
            <StylizedTerrain pathProgress={pathProgress} />
            <StylizedFloraAndArchitecture />
            <Cyclist targetProgress={pathProgress} reducedMotion={reducedMotion} />
            <FloatingParticles isLowPower={isLowPower} reducedMotion={reducedMotion} />
            <CameraRig targetProgress={pathProgress} reducedMotion={reducedMotion} />
          </Suspense>
        </Canvas>
      </div>
    </SceneErrorBoundary>
  );
}
