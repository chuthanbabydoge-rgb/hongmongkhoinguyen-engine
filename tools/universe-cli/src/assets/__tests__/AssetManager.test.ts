import { AssetManager } from "../AssetManager.js";

describe("AssetManager", () => {
  test("should create singleton instance", () => {
    const manager = AssetManager.getInstance();
    const manager2 = AssetManager.getInstance();
    expect(manager).toBe(manager2);
  });

  test("should list assets", () => {
    const manager = AssetManager.getInstance();
    const assets = manager.list();
    expect(Array.isArray(assets)).toBe(true);
  });

  test("should get asset types", () => {
    const manager = AssetManager.getInstance();
    const types = manager.getAssetTypes();
    expect(Array.isArray(types)).toBe(true);
    expect(types.length).toBeGreaterThan(0);
  });

  test("should get dependency graph", () => {
    const manager = AssetManager.getInstance();
    const graph = manager.getDependencyGraph();
    expect(graph).toBeDefined();
  });
});
