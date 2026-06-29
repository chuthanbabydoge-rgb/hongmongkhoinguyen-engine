import { EntityManager } from "../EntityManager.js";

describe("EntityManager", () => {
  test("should initialize", async () => {
    const manager = await EntityManager.getInstance();
    expect(manager).toBeDefined();
  });

  test("should list entities", async () => {
    const manager = await EntityManager.getInstance();
    const entities = manager.list();
    expect(Array.isArray(entities)).toBe(true);
  });

  test("should create entity", async () => {
    const manager = await EntityManager.getInstance();
    const entity = await manager.create("TestEntity", "Test Entity");
    expect(entity).toBeDefined();
    expect(entity?.name).toBe("TestEntity");
  });
});
