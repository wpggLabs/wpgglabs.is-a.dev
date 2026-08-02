import { describe, expect, it } from "vitest";
import { quadBounds, quadToMatrix3d, type Quad } from "./homography";

describe("billboard homography", () => {
  const rectangle: Quad = [
    { x: 0, y: 0 },
    { x: 100, y: 0 },
    { x: 100, y: 50 },
    { x: 0, y: 50 },
  ];

  it("maps an axis-aligned box to the identity transform", () => {
    expect(quadToMatrix3d(rectangle, 100, 50)).toBe(
      "matrix3d(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1)",
    );
  });

  it("rejects degenerate input and reports stable bounds", () => {
    expect(quadToMatrix3d(rectangle, 0, 50)).toBeNull();
    expect(quadBounds(rectangle)).toEqual({ left: 0, top: 0, width: 100, height: 50 });
  });
});
