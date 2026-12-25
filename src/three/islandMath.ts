export const ISLAND_RADIUS = 19.5;
export const PATH_WIDTH = 1.65;

export const STATION_IDS = [
  'home',
  'about',
  'skills',
  'projects',
  'journey',
  'contact',
] as const;

export type StationId = (typeof STATION_IDS)[number];

/**
 * Open winding journey path from Start (t = 0) to Destination (t = 1)
 * across the low-poly purple island.
 */
export function getPathXZ(t: number): { x: number; z: number } {
  const clamped = Math.max(0, Math.min(1, t));
  // Sweeps from front-left (-13, 10) through rolling curves to back-right (12, -10)
  const x = -13 + clamped * 25 + Math.sin(clamped * Math.PI * 2) * 3.2;
  const z = 10.5 - clamped * 20.5 + Math.cos(clamped * Math.PI * 1.5) * 2.4;
  return { x, z };
}

/**
 * Closest distance from (x, z) to the open winding path (sampled).
 */
export function distanceToPath(x: number, z: number): number {
  let minD2 = Infinity;
  for (let i = 0; i <= 40; i++) {
    const p = getPathXZ(i / 40);
    const dx = x - p.x;
    const dz = z - p.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < minD2) minD2 = d2;
  }
  return Math.sqrt(minD2);
}

/**
 * Deterministic heightfield for the low-poly purple island.
 * Keeps the winding journey path smooth while raising scenic hills around it.
 */
export function getIslandHeight(x: number, z: number): number {
  const r = Math.sqrt(x * x + z * z);
  const angle = Math.atan2(z, x);

  const shoreWobble =
    Math.sin(angle * 3 + 0.4) * 1.4 +
    Math.cos(angle * 5 - 0.9) * 0.8 +
    Math.sin(angle * 2 + 1.7) * 0.9;
  const effectiveRadius = ISLAND_RADIUS + shoreWobble;

  if (r > effectiveRadius) {
    return -0.35;
  }

  const normR = r / effectiveRadius;
  const baseElevation = Math.pow(Math.max(0, 1 - normR * normR), 1.35) * 1.35;

  // Scenic hills off to the sides of the road
  const hill1 = Math.exp(-((x + 6) ** 2 + (z + 5) ** 2) / 18) * 2.9;
  const hill2 = Math.exp(-((x - 7) ** 2 + (z - 5) ** 2) / 16) * 2.3;
  const hill3 = Math.exp(-(x * x + z * z) / 36) * 1.5;

  const distFromPath = distanceToPath(x, z);
  const pathFlatten = Math.exp(-(distFromPath * distFromPath) / 2.8);

  const rawHeight = baseElevation + hill1 + hill2 + hill3;
  const pathTargetHeight = 0.72;

  return rawHeight * (1 - pathFlatten * 0.72) + pathTargetHeight * (pathFlatten * 0.72);
}

/**
 * Returns the 3D position and forward heading angle (in radians) along the journey path.
 */
export function getPathPosition(progress: number): {
  x: number;
  y: number;
  z: number;
  heading: number;
} {
  const t = Math.max(0, Math.min(1, progress));
  const { x, z } = getPathXZ(t);
  const y = getIslandHeight(x, z);

  const eps = 0.005;
  const next = getPathXZ(Math.min(1, t + eps));
  const prev = getPathXZ(Math.max(0, t - eps));
  const dx = next.x - prev.x;
  const dz = next.z - prev.z;
  // Heading so -Z local forward points along (dx, dz)
  const heading = Math.atan2(-dx, -dz);

  return { x, y, z, heading };
}
