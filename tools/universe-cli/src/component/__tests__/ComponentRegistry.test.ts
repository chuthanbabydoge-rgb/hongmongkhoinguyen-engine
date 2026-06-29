import { ComponentRegistry } from "../ComponentRegistry.js";
import { Component, createComponentId } from "../Component.js";

describe("ComponentRegistry", () => {
  test("should create registry", () => {
    const registry = new ComponentRegistry();
    expect(registry).toBeDefined();
  });

  test("should register component", () => {
    const registry = new ComponentRegistry();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    registry.register(component);
    const found = registry.find(component.id);
    expect(found).toBeDefined();
  });

  test("should find by type", () => {
    const registry = new ComponentRegistry();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    registry.register(component);
    const found = registry.findByType("Transform");
    expect(found.length).toBe(1);
  });

  test("should unregister component", () => {
    const registry = new ComponentRegistry();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    registry.register(component);
    registry.unregister(component.id);
    const found = registry.find(component.id);
    expect(found).toBeUndefined();
  });
});
