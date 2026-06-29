import { describe, it, expect, beforeEach } from "vitest";
import { NetworkEntity } from "../NetworkEntity.js";

describe("NetworkEntity", () => {
  let entity: NetworkEntity;

  beforeEach(() => {
    entity = new NetworkEntity("test-entity");
  });

  it("should create entity with id", () => {
    expect(entity.id).toBe("test-entity");
  });

  it("should spawn entity", () => {
    entity.spawn();
    expect(entity.isDestroyed()).toBe(false);
  });

  it("should despawn entity", () => {
    entity.spawn();
    entity.despawn();
    expect(entity.isDestroyed()).toBe(false);
  });

  it("should destroy entity", () => {
    entity.destroy();
    expect(entity.isDestroyed()).toBe(true);
  });

  it("should tick entity", () => {
    entity.spawn();
    expect(() => entity.tick(0.016)).not.toThrow();
  });

  it("should emit spawned event", () => {
    let emitted = false;
    entity.on("spawned", (id) => {
      emitted = true;
      expect(id).toBe("test-entity");
    });
    entity.spawn();
    expect(emitted).toBe(true);
  });

  it("should emit despawned event", () => {
    let emitted = false;
    entity.on("despawned", (id) => {
      emitted = true;
      expect(id).toBe("test-entity");
    });
    entity.despawn();
    expect(emitted).toBe(true);
  });

  it("should emit destroyed event", () => {
    let emitted = false;
    entity.on("destroyed", (id) => {
      emitted = true;
      expect(id).toBe("test-entity");
    });
    entity.destroy();
    expect(emitted).toBe(true);
  });
});
