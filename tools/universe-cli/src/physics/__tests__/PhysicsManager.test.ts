import { PhysicsManager, PhysicsSettings } from "../index.js";

describe("PhysicsManager", () => {
  let manager: PhysicsManager;

  beforeEach(() => {
    manager = PhysicsManager.getInstance();
  });

  afterEach(async () => {
    if (manager.isInitialized()) {
      await manager.shutdown();
    }
  });

  test("should be a singleton", () => {
    const manager2 = PhysicsManager.getInstance();
    expect(manager).toBe(manager2);
  });

  test("should initialize", async () => {
    await manager.initialize();
    expect(manager.isInitialized()).toBe(true);
  });

  test("should shutdown", async () => {
    await manager.initialize();
    await manager.shutdown();
    expect(manager.isInitialized()).toBe(false);
  });

  test("should create world", () => {
    const world = manager.createWorld("test-world");
    expect(world).toBeDefined();
    expect(world.id).toBe("test-world");
  });

  test("should get world", () => {
    const world = manager.createWorld("test-world");
    const retrieved = manager.getWorld("test-world");
    expect(retrieved).toBe(world);
  });

  test("should destroy world", () => {
    manager.createWorld("test-world");
    manager.destroyWorld("test-world");
    const retrieved = manager.getWorld("test-world");
    expect(retrieved).toBeUndefined();
  });

  test("should list worlds", () => {
    manager.createWorld("world1");
    manager.createWorld("world2");
    const worlds = manager.getWorlds();
    expect(worlds.length).toBe(2);
  });

  test("should pause and resume", async () => {
    await manager.initialize();
    manager.pause();
    manager.resume();
  });

  test("should step", async () => {
    await manager.initialize();
    manager.createWorld("test-world");
    expect(() => manager.step(0.016)).not.toThrow();
  });
});
