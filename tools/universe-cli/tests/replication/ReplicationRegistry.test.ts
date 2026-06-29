import { describe, it, expect, beforeEach } from "vitest";
import { ReplicationRegistry } from "../../src/replication/ReplicationRegistry.js";
import { ReplicationEntity } from "../../src/replication/ReplicationEntity.js";
import { ReplicationComponent } from "../../src/replication/ReplicationComponent.js";

describe("ReplicationRegistry", () => {
  let registry: ReplicationRegistry;

  beforeEach(() => {
    registry = new ReplicationRegistry();
  });

  it("should register entity", () => {
    const entity = new ReplicationEntity("entity-1");
    registry.registerEntity(entity);
    expect(registry.getEntity("entity-1")).toBe(entity);
  });

  it("should unregister entity", () => {
    const entity = new ReplicationEntity("entity-1");
    registry.registerEntity(entity);
    registry.unregisterEntity("entity-1");
    expect(registry.getEntity("entity-1")).toBeUndefined();
  });

  it("should get all entities", () => {
    const entity1 = new ReplicationEntity("entity-1");
    const entity2 = new ReplicationEntity("entity-2");
    registry.registerEntity(entity1);
    registry.registerEntity(entity2);
    const entities = registry.getAllEntities();
    expect(entities.length).toBe(2);
  });

  it("should register component", () => {
    const component = new ReplicationComponent("component-1", "transform");
    registry.registerComponent(component);
    expect(registry.getComponent("component-1")).toBe(component);
  });

  it("should unregister component", () => {
    const component = new ReplicationComponent("component-1", "transform");
    registry.registerComponent(component);
    registry.unregisterComponent("component-1");
    expect(registry.getComponent("component-1")).toBeUndefined();
  });

  it("should get all components", () => {
    const component1 = new ReplicationComponent("component-1", "transform");
    const component2 = new ReplicationComponent("component-2", "mesh");
    registry.registerComponent(component1);
    registry.registerComponent(component2);
    const components = registry.getAllComponents();
    expect(components.length).toBe(2);
  });

  it("should clear all", () => {
    const entity = new ReplicationEntity("entity-1");
    const component = new ReplicationComponent("component-1", "transform");
    registry.registerEntity(entity);
    registry.registerComponent(component);
    registry.clear();
    expect(registry.getEntityCount()).toBe(0);
    expect(registry.getComponentCount()).toBe(0);
  });

  it("should count entities", () => {
    const entity1 = new ReplicationEntity("entity-1");
    const entity2 = new ReplicationEntity("entity-2");
    registry.registerEntity(entity1);
    registry.registerEntity(entity2);
    expect(registry.getEntityCount()).toBe(2);
  });

  it("should count components", () => {
    const component1 = new ReplicationComponent("component-1", "transform");
    const component2 = new ReplicationComponent("component-2", "mesh");
    registry.registerComponent(component1);
    registry.registerComponent(component2);
    expect(registry.getComponentCount()).toBe(2);
  });
});
