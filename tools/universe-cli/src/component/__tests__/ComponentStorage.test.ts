import { ComponentStorage } from "../ComponentStorage.js";
import { Component, createComponentId } from "../Component.js";

describe("ComponentStorage", () => {
  test("should create storage", () => {
    const storage = new ComponentStorage();
    expect(storage).toBeDefined();
  });

  test("should attach component", () => {
    const storage = new ComponentStorage();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    storage.attach("entity1", component);
    const found = storage.findByEntity("entity1");
    expect(found.length).toBe(1);
  });

  test("should detach component", () => {
    const storage = new ComponentStorage();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    storage.attach("entity1", component);
    const detached = storage.detach("entity1", component.id);
    expect(detached).toBeDefined();
  });

  test("should find by entity", () => {
    const storage = new ComponentStorage();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    storage.attach("entity1", component);
    const found = storage.findByEntity("entity1");
    expect(found.length).toBe(1);
  });
});
