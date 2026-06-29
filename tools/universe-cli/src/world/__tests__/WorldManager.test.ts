import { WorldManager } from "../WorldManager.js";

describe("WorldManager", () => {
  test("should initialize", async () => {
    const manager = await WorldManager.getInstance();
    expect(manager).toBeDefined();
  });

  test("should list worlds", async () => {
    const manager = await WorldManager.getInstance();
    const worlds = manager.list();
    expect(Array.isArray(worlds)).toBe(true);
  });

  test("should create world", async () => {
    const manager = await WorldManager.getInstance();
    const world = await manager.create("TestWorld", "Test World");
    expect(world).toBeDefined();
    expect(world?.name).toBe("TestWorld");
  });
});
