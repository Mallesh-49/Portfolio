import { useEffect, useState } from 'react';

export interface WebGLCapabilities {
  supported: boolean;
  isLowPower: boolean;
  checked: boolean;
}

/**
 * Detects WebGL availability and basic mobile/low-power constraints
 * so the 3D scene can scale DPR, particles, and shadows safely.
 */
export function useWebGLSupport(): WebGLCapabilities {
  const [capabilities, setCapabilities] = useState<WebGLCapabilities>({
    supported: true,
    isLowPower: false,
    checked: false,
  });

  useEffect(() => {
    let supported = false;
    try {
      const canvas = document.createElement('canvas');
      const gl =
        canvas.getContext('webgl2', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('webgl', { failIfMajorPerformanceCaveat: false }) ||
        canvas.getContext('experimental-webgl');
      supported = Boolean(gl);
    } catch {
      supported = false;
    }

    const isMobileViewport = window.innerWidth < 768;
    const lowHardwareThreads =
      typeof navigator.hardwareConcurrency === 'number' && navigator.hardwareConcurrency <= 4;

    setCapabilities({
      supported,
      isLowPower: isMobileViewport || lowHardwareThreads,
      checked: true,
    });
  }, []);

  return capabilities;
}
