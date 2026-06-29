import { WorldPartition } from "../WorldPartition.js";

describe("WorldPartition", () => {
  test("should create partition", () => {
    const partition = new WorldPartition("grid");
    expect(partition).toBeDefined();
  });

  test("should partition world", () => {
    const partition = new WorldPartition("grid");
    const result = partition.partition({});
    expect(Array.isArray(result)).toBe(true);
  });

  test("should support different partition types", () => {
    const grid = new WorldPartition("grid");
    const quadTree = new WorldPartition("quad_tree");
    const octree = new WorldPartition("octree");
    const custom = new WorldPartition("custom");

    expect(grid).toBeDefined();
    expect(quadTree).toBeDefined();
    expect(octree).toBeDefined();
    expect(custom).toBeDefined();
  });
});
