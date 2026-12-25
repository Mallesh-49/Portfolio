import { useEffect, useMemo } from 'react';
import * as THREE from 'three';

interface AtmosphereProps {
  isNight: boolean;
  isLowPower: boolean;
}

export function Atmosphere({ isNight, isLowPower }: AtmosphereProps) {
  const skyUniforms = useMemo(
    () => ({
      uTopColor: { value: new THREE.Color('#0b081a') },
      uBottomColor: { value: new THREE.Color('#241748') },
    }),
    [],
  );

  useEffect(() => {
    skyUniforms.uTopColor.value.set(isNight ? '#070514' : '#c6daff');
    skyUniforms.uBottomColor.value.set(isNight ? '#2a1859' : '#8cb3f8');
  }, [isNight, skyUniforms]);

  const starGeometry = useMemo(() => {
    const count = isLowPower ? 320 : 650;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const s1 = Math.sin(i * 12.9898) * 43758.5453;
      const s2 = Math.sin(i * 78.233) * 24634.6345;
      const s3 = Math.sin(i * 39.425) * 19283.4123;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);
      const r3 = s3 - Math.floor(s3);
      const theta = r1 * Math.PI * 2;
      const phi = Math.acos(0.15 + r2 * 0.85);
      const radius = 88 + r3 * 22;
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi);
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [isLowPower]);

  useEffect(() => {
    return () => {
      starGeometry.dispose();
    };
  }, [starGeometry]);

  const fogColor = isNight ? '#150e30' : '#96b9f8';
  const oceanColor = isNight ? '#100a26' : '#8cb3f8';

  return (
    <>
      <color attach="background" args={[fogColor]} />
      <fog attach="fog" args={[fogColor, 38, 125]} />

      {/* Sky dome */}
      <mesh scale={[-1, 1, 1]}>
        <sphereGeometry args={[120, 24, 16]} />
        <shaderMaterial
          side={THREE.BackSide}
          depthWrite={false}
          uniforms={skyUniforms}
          vertexShader={`
            varying vec3 vWorldPos;
            void main() {
              vec4 worldPosition = modelMatrix * vec4(position, 1.0);
              vWorldPos = worldPosition.xyz;
              gl_Position = projectionMatrix * viewMatrix * worldPosition;
            }
          `}
          fragmentShader={`
            uniform vec3 uTopColor;
            uniform vec3 uBottomColor;
            varying vec3 vWorldPos;
            void main() {
              float h = normalize(vWorldPos).y;
              float t = clamp(h * 1.4 + 0.15, 0.0, 1.0);
              gl_FragColor = vec4(mix(uBottomColor, uTopColor, t), 1.0);
            }
          `}
        />
      </mesh>

      {/* Night starfield & moon glow */}
      {isNight && (
        <group>
          <points geometry={starGeometry}>
            <pointsMaterial
              color="#ddd6fe"
              size={0.38}
              transparent
              opacity={0.78}
              sizeAttenuation
              depthWrite={false}
            />
          </points>
          <mesh position={[-26, 28, -48]}>
            <sphereGeometry args={[3.2, 24, 24]} />
            <meshBasicMaterial color="#e9d5ff" />
          </mesh>
        </group>
      )}

      {/* Surrounding calm ocean plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.05, 0]} receiveShadow>
        <planeGeometry args={[280, 280]} />
        <meshStandardMaterial color={oceanColor} roughness={0.92} metalness={0.04} />
      </mesh>

      {/* Lighting */}
      <ambientLight intensity={isNight ? 0.55 : 0.95} color={isNight ? '#8b7cf6' : '#e8efff'} />
      <hemisphereLight
        args={[isNight ? '#7c6cf0' : '#dbe8ff', isNight ? '#1a1038' : '#6c5ce7', isNight ? 0.55 : 0.7]}
      />
      <directionalLight
        position={[22, 32, 18]}
        intensity={isNight ? 0.9 : 1.55}
        color={isNight ? '#b4a5ff' : '#fff8ee'}
        castShadow={!isLowPower}
        shadow-mapSize-width={isLowPower ? 512 : 1024}
        shadow-mapSize-height={isLowPower ? 512 : 1024}
        shadow-camera-near={5}
        shadow-camera-far={90}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={26}
        shadow-camera-bottom={-26}
        shadow-bias={-0.0005}
      />
      <directionalLight
        position={[-18, 12, -16]}
        intensity={isNight ? 0.45 : 0.4}
        color="#a78bfa"
      />
    </>
  );
}
