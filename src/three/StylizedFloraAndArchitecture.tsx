import { useMemo } from 'react';
import { Html } from '@react-three/drei';
import { distanceToPath, getIslandHeight, getPathPosition, PATH_WIDTH } from './islandMath';

function LandmarkLabel({ text }: { text: string }) {
  return (
    <Html position={[0, 2.85, 0]} center distanceFactor={20} zIndexRange={[10, 0]}>
      <div className="pointer-events-none select-none whitespace-nowrap rounded-full border border-white/50 bg-slate-900/75 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-white shadow-lg backdrop-blur-md">
        {text}
      </div>
    </Html>
  );
}

function LowPolyPine({
  position,
  scale = 1,
  color = '#3c1b8a',
}: {
  position: [number, number, number];
  scale?: number;
  color?: string;
}) {
  return (
    <group position={position} scale={scale}>
      {/* Trunk */}
      <mesh position={[0, 0.25, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.14, 0.5, 6]} />
        <meshStandardMaterial color="#2a125e" roughness={0.9} flatShading />
      </mesh>
      {/* Bottom cone */}
      <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.72, 1.15, 7]} />
        <meshStandardMaterial color={color} roughness={0.85} flatShading />
      </mesh>
      {/* Middle cone */}
      <mesh position={[0, 1.45, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.56, 1.0, 7]} />
        <meshStandardMaterial color={color} roughness={0.85} flatShading />
      </mesh>
      {/* Top cone */}
      <mesh position={[0, 1.98, 0]} castShadow receiveShadow>
        <coneGeometry args={[0.38, 0.82, 7]} />
        <meshStandardMaterial color={color} roughness={0.85} flatShading />
      </mesh>
    </group>
  );
}

function LowPolyPerson({
  position,
  shirtColor = '#f97316',
  rotationY = 0,
}: {
  position: [number, number, number];
  shirtColor?: string;
  rotationY?: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Legs */}
      <mesh position={[-0.07, 0.22, 0]} castShadow>
        <boxGeometry args={[0.1, 0.44, 0.1]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} />
      </mesh>
      <mesh position={[0.07, 0.22, 0]} castShadow>
        <boxGeometry args={[0.1, 0.44, 0.1]} />
        <meshStandardMaterial color="#1e1b4b" roughness={0.8} />
      </mesh>
      {/* Torso */}
      <mesh position={[0, 0.62, 0]} castShadow>
        <boxGeometry args={[0.28, 0.38, 0.16]} />
        <meshStandardMaterial color={shirtColor} roughness={0.75} />
      </mesh>
      {/* Head */}
      <mesh position={[0, 0.94, 0]} castShadow>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial color="#fbd3b6" roughness={0.7} />
      </mesh>
    </group>
  );
}

export function StylizedFloraAndArchitecture() {
  const trees = useMemo(() => {
    const palette = ['#3c1b8a', '#4c24a8', '#5629bd', '#311473'];
    const items: Array<{ pos: [number, number, number]; scale: number; color: string }> = [];

    for (let i = 0; i < 62; i++) {
      const s1 = Math.sin(i * 19.31 + 1.1) * 43758.5453;
      const s2 = Math.sin(i * 41.77 + 2.7) * 43758.5453;
      const r1 = s1 - Math.floor(s1);
      const r2 = s2 - Math.floor(s2);

      const angle = r1 * Math.PI * 2;
      const radius = 2.8 + r2 * 14.5;

      const x = Math.cos(angle) * radius;
      const z = Math.sin(angle) * radius;
      if (distanceToPath(x, z) < PATH_WIDTH * 1.9) continue;
      const y = getIslandHeight(x, z);
      if (y < 0.25) continue;

      items.push({
        pos: [x, y - 0.05, z],
        scale: 0.72 + (i % 5) * 0.14,
        color: palette[i % palette.length],
      });
    }
    return items;
  }, []);

  // Compute landmark positions along the open winding journey path (t = 0 .. 1)
  const landmarks = useMemo(() => {
    return Array.from({ length: 6 }, (_, idx) => {
      const p = idx / 5;
      const pathPos = getPathPosition(p);
      // Offset perpendicular to path heading (except destination arch which sits on/near path end)
      const side = idx % 2 === 0 ? -2.4 : 2.5;
      const perpX = Math.cos(pathPos.heading) * side;
      const perpZ = -Math.sin(pathPos.heading) * side;
      const lx = idx === 5 ? pathPos.x : pathPos.x + perpX;
      const lz = idx === 5 ? pathPos.z : pathPos.z + perpZ;
      const ly = getIslandHeight(lx, lz);
      return {
        pos: [lx, ly, lz] as [number, number, number],
        rotY: pathPos.heading,
      };
    });
  }, []);

  return (
    <group>
      {/* Low-poly purple pine trees */}
      {trees.map((tree, idx) => (
        <LowPolyPine key={idx} position={tree.pos} scale={tree.scale} color={tree.color} />
      ))}

      {/* 0: Home / Intro — Mailbox + Welcome Character */}
      <group position={landmarks[0].pos} rotation={[0, landmarks[0].rotY, 0]}>
        <LandmarkLabel text="Intro" />
        <mesh position={[0, 0.45, 0]} castShadow>
          <cylinderGeometry args={[0.05, 0.05, 0.9, 6]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0.92, 0]} castShadow>
          <boxGeometry args={[0.36, 0.26, 0.5]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
        <LowPolyPerson position={[0.65, 0, 0.2]} shirtColor="#fb923c" rotationY={-0.4} />
      </group>

      {/* 1: About — Cozy Low-Poly Cabin */}
      <group position={landmarks[1].pos} rotation={[0, landmarks[1].rotY, 0]}>
        <LandmarkLabel text="About" />
        <mesh position={[0, 0.65, 0]} castShadow receiveShadow>
          <boxGeometry args={[1.9, 1.3, 1.6]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.8} />
        </mesh>
        <mesh position={[0, 1.65, 0]} rotation={[0, Math.PI / 4, 0]} castShadow>
          <coneGeometry args={[1.65, 1.1, 4]} />
          <meshStandardMaterial color="#fb923c" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0.45, 1.9, -0.3]} castShadow>
          <boxGeometry args={[0.25, 0.65, 0.25]} />
          <meshStandardMaterial color="#475569" roughness={0.85} />
        </mesh>
        {/* Warm window */}
        <mesh position={[0, 0.7, 0.81]}>
          <planeGeometry args={[0.45, 0.45]} />
          <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={0.8} />
        </mesh>
      </group>

      {/* 2: Skills — Truss Stage & Crowd */}
      <group position={landmarks[2].pos} rotation={[0, landmarks[2].rotY, 0]}>
        <LandmarkLabel text="Skills" />
        {/* Stage base */}
        <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.5, 0.36, 1.8]} />
          <meshStandardMaterial color="#1e1b4b" roughness={0.7} />
        </mesh>
        {/* Truss pillars */}
        {[-1.1, 1.1].map((px) =>
          [-0.75, 0.75].map((pz) => (
            <mesh key={`${px}-${pz}`} position={[px, 1.15, pz]} castShadow>
              <boxGeometry args={[0.1, 1.9, 0.1]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.4} roughness={0.4} />
            </mesh>
          )),
        )}
        {/* Roof frame */}
        <mesh position={[0, 2.1, 0]} castShadow>
          <boxGeometry args={[2.4, 0.12, 1.7]} />
          <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.5} />
        </mesh>
        {/* Glowing backdrop screen */}
        <mesh position={[0, 1.2, -0.7]}>
          <planeGeometry args={[1.7, 1.1]} />
          <meshStandardMaterial color="#38bdf8" emissive="#818cf8" emissiveIntensity={0.9} />
        </mesh>
        {/* Small crowd */}
        <LowPolyPerson position={[-0.7, 0, 1.4]} shirtColor="#f97316" rotationY={Math.PI} />
        <LowPolyPerson position={[-0.1, 0, 1.65]} shirtColor="#38bdf8" rotationY={Math.PI} />
        <LowPolyPerson position={[0.55, 0, 1.45]} shirtColor="#a855f7" rotationY={Math.PI} />
      </group>

      {/* 3: Projects — Coral/Peach Studio Van / Food Truck */}
      <group position={landmarks[3].pos} rotation={[0, landmarks[3].rotY, 0]}>
        <LandmarkLabel text="Projects" />
        {/* Van body */}
        <mesh position={[0, 0.75, 0]} castShadow receiveShadow>
          <boxGeometry args={[2.4, 1.25, 1.25]} />
          <meshStandardMaterial color="#ff9f7f" roughness={0.65} />
        </mesh>
        {/* Roof accent */}
        <mesh position={[0, 1.52, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <capsuleGeometry args={[0.25, 1.2, 6, 10]} />
          <meshStandardMaterial color="#fb7185" roughness={0.6} />
        </mesh>
        {/* Wheels */}
        {[-0.75, 0.75].map((wx) =>
          [-0.64, 0.64].map((wz) => (
            <mesh key={`${wx}-${wz}`} position={[wx, 0.24, wz]} rotation={[Math.PI / 2, 0, 0]} castShadow>
              <cylinderGeometry args={[0.24, 0.24, 0.14, 12]} />
              <meshStandardMaterial color="#1e1b4b" roughness={0.85} />
            </mesh>
          )),
        )}
      </group>

      {/* 4: Journey — Giant Clapperboard Monument */}
      <group position={landmarks[4].pos} rotation={[0, landmarks[4].rotY, 0]}>
        <LandmarkLabel text="Journey" />
        <mesh position={[0, 0.75, 0]} castShadow>
          <boxGeometry args={[1.6, 1.15, 0.18]} />
          <meshStandardMaterial color="#1e1b4b" roughness={0.75} />
        </mesh>
        <mesh position={[0, 1.48, 0]} rotation={[0, 0, 0.18]} castShadow>
          <boxGeometry args={[1.65, 0.28, 0.18]} />
          <meshStandardMaterial color="#f8fafc" roughness={0.5} />
        </mesh>
      </group>

      {/* 5: Contact — Destination Arch & Beacon */}
      <group position={landmarks[5].pos} rotation={[0, landmarks[5].rotY, 0]}>
        <LandmarkLabel text="Contact · Destination" />
        <mesh position={[-1.1, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 2.2, 8]} />
          <meshStandardMaterial color="#4c1d95" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[1.1, 1.1, 0]} castShadow>
          <cylinderGeometry args={[0.12, 0.16, 2.2, 8]} />
          <meshStandardMaterial color="#4c1d95" roughness={0.75} flatShading />
        </mesh>
        <mesh position={[0, 2.25, 0]} castShadow>
          <boxGeometry args={[2.6, 0.28, 0.35]} />
          <meshStandardMaterial color="#fb923c" roughness={0.65} />
        </mesh>
        <mesh position={[0, 2.6, 0]}>
          <sphereGeometry args={[0.18, 10, 10]} />
          <meshStandardMaterial color="#fde047" emissive="#facc15" emissiveIntensity={1.2} />
        </mesh>
      </group>
    </group>
  );
}
