import { CollisionMatrix } from "../index.js";

describe("CollisionMatrix", () => {
  let matrix: CollisionMatrix;

  beforeEach(() => {
    matrix = new CollisionMatrix();
  });

  test("should have all collisions enabled by default", () => {
    expect(matrix.getCollision(0, 1)).toBe(true);
  });

  test("should set collision", () => {
    matrix.setCollision(0, 1, false);
    expect(matrix.getCollision(0, 1)).toBe(false);
  });

  test("should set collision bidirectionally", () => {
    matrix.setCollision(0, 1, false);
    expect(matrix.getCollision(1, 0)).toBe(false);
  });

  test("should ignore layer", () => {
    matrix.ignoreLayer(5);
    expect(matrix.getCollision(5, 0)).toBe(false);
    expect(matrix.getCollision(0, 5)).toBe(false);
  });

  test("should get layer mask", () => {
    const mask = matrix.getLayerMask(0);
    expect(typeof mask).toBe("number");
  });

  test("should clear matrix", () => {
    matrix.setCollision(0, 1, false);
    matrix.clear();
    expect(matrix.getCollision(0, 1)).toBe(true);
  });
});
