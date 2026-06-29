import { describe, it, expect, beforeEach } from "vitest";
import { NetworkWorld } from "../NetworkWorld.js";
import { NetworkSettings } from "../NetworkSettings.js";

describe("NetworkWorld", () => {
  let world: NetworkWorld;
  let settings: NetworkSettings;

  beforeEach(() => {
    settings = new NetworkSettings();
    world = new NetworkWorld("test-world", settings);
  });

  it("should create world with id", () => {
    expect(world.id).toBe("test-world");
  });

  it("should create entity", () => {
    const entity = world.createEntity("entity-1");
    expect(entity).toBeDefined();
    expect(entity.id).toBe("entity-1");
  });

  it("should remove entity", () => {
    world.createEntity("entity-1");
    world.removeEntity("entity-1");
    const entities = world.getEntities();
    expect(entities.length).toBe(0);
  });

  it("should get entities", () => {
    world.createEntity("entity-1");
    world.createEntity("entity-2");
    const entities = world.getEntities();
    expect(entities.length).toBe(2);
  });

  it("should increment tick", () => {
    const initialTick = world.getTick();
    world.incrementTick();
    expect(world.getTick()).toBe(initialTick + 1);
  });

  it("should destroy world", () => {
    world.destroy();
    expect(world.isDestroyed()).toBe(true);
  });
});
