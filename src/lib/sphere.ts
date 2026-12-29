export interface Point3D {
  x: number;
  y: number;
  z: number;
}

/** Spreads points evenly over a unit sphere (Fibonacci lattice). */
export function spherePoints(count: number): Point3D[] {
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: count }, (_, i) => {
    const y = 1 - (2 * (i + 0.5)) / count;
    const radius = Math.sqrt(1 - y * y);
    return { x: Math.cos(goldenAngle * i) * radius, y, z: Math.sin(goldenAngle * i) * radius };
  });
}

/** Rotates around the vertical axis, then the horizontal one. */
export function rotate({ x, y, z }: Point3D, yaw: number, pitch: number): Point3D {
  const x1 = x * Math.cos(yaw) + z * Math.sin(yaw);
  const z1 = z * Math.cos(yaw) - x * Math.sin(yaw);
  return {
    x: x1,
    y: y * Math.cos(pitch) - z1 * Math.sin(pitch),
    z: y * Math.sin(pitch) + z1 * Math.cos(pitch),
  };
}
