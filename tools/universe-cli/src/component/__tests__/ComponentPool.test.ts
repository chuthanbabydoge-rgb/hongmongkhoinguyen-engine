import { ComponentPool } from "../ComponentPool.js";
import { Component, createComponentId } from "../Component.js";

describe("ComponentPool", () => {
  test("should create pool", () => {
    const pool = new ComponentPool();
    expect(pool).toBeDefined();
  });

  test("should acquire and release", () => {
    const pool = new ComponentPool();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    pool.release(component);
    const acquired = pool.acquire("Transform");
    expect(acquired).toBeDefined();
  });

  test("should return null when pool empty", () => {
    const pool = new ComponentPool();
    const acquired = pool.acquire("Transform");
    expect(acquired).toBeNull();
  });

  test("should get pool size", () => {
    const pool = new ComponentPool();
    const component: Component = {
      id: createComponentId(),
      type: "Transform",
      enabled: true,
      data: {},
      init(): void {},
      update(deltaTime: number): void {},
      destroy(): void {}
    };
    pool.release(component);
    const size = pool.getPoolSize("Transform");
    expect(size).toBe(1);
  });
});
