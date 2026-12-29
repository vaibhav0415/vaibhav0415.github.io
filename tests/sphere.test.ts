import { describe, expect, it } from "vitest";
import { rotate, spherePoints, type Point3D } from "@/lib/sphere";

const length = ({ x, y, z }: Point3D) => Math.hypot(x, y, z);

describe("sphere", () => {
  it("places every point on the unit sphere", () => {
    const points = spherePoints(50);
    expect(points).toHaveLength(50);
    for (const point of points) expect(length(point)).toBeCloseTo(1);
  });

  it("rotates without changing the distance from the centre", () => {
    expect(length(rotate({ x: 1, y: 2, z: 3 }, 0.7, -1.2))).toBeCloseTo(length({ x: 1, y: 2, z: 3 }));
  });
});
