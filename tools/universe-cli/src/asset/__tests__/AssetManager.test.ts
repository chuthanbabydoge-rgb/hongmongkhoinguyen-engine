import { AssetManager } from "../AssetManager.js";

describe("AssetManager", () => {
  test("should initialize", async () => {
    const manager = await AssetManager.getInstance();
    expect(manager).toBeDefined();
  });

  test("should list assets", async () => {
    const manager = await AssetManager.getInstance();
    const assets = manager.list();
    expect(Array.isArray(assets)).toBe(true);
  });

  test("should find asset", async () => {
    const manager = await AssetManager.getInstance();
    const asset = manager.find("test-asset");
    expect(asset).toBeUndefined();
  });
});
