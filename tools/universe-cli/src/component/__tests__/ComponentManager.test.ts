import { ComponentManager } from "../ComponentManager.js";

describe("ComponentManager", () => {
  test("should initialize", () => {
    const manager = ComponentManager.getInstance();
    expect(manager).toBeDefined();
  });

  test("should create component", async () => {
    const manager = ComponentManager.getInstance();
    const component = await manager.create("Transform", { position: { x: 0, y: 0, z: 0 } });
    expect(component).toBeDefined();
    expect(component?.type).toBe("Transform");
  });

  test("should find component", async () => {
    const manager = ComponentManager.getInstance();
    const component = await manager.create("Transform", { position: { x: 0, y: 0, z: 0 } });
    if (component) {
      const found = manager.find(component.id);
      expect(found).toBeDefined();
    }
  });

  test("should destroy component", async () => {
    const manager = ComponentManager.getInstance();
    const component = await manager.create("Transform", { position: { x: 0, y: 0, z: 0 } });
    if (component) {
      const destroyed = manager.destroy(component.id);
      expect(destroyed).toBe(true);
    }
  });
});
