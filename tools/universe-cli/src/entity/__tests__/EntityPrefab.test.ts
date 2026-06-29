import { EntityFactory } from "../EntityFactory.js";
import { EntityPrefabManager } from "../EntityPrefab.js";

describe("EntityPrefabManager", () => {
  test("should create prefab", () => {
    const manager = new EntityPrefabManager();
    const entity = EntityFactory.createEmpty("test", "Test");
    const prefab = manager.createPrefab("prefab1", "Prefab 1", entity);
    expect(prefab).toBeDefined();
    expect(prefab.id).toBe("prefab1");
  });

  test("should instantiate prefab", () => {
    const manager = new EntityPrefabManager();
    const entity = EntityFactory.createEmpty("test", "Test");
    manager.createPrefab("prefab1", "Prefab 1", entity);
    const instantiated = manager.instantiate("prefab1");
    expect(instantiated).toBeDefined();
  });

  test("should apply prefab", () => {
    const manager = new EntityPrefabManager();
    const entity = EntityFactory.createEmpty("test", "Test");
    manager.createPrefab("prefab1", "Prefab 1", entity);
    const target = EntityFactory.createEmpty("target", "Target");
    const applied = manager.apply("prefab1", target);
    expect(applied).toBe(true);
  });
});
