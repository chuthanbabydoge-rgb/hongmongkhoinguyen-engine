import { describe, it, expect } from "vitest";
import { Snapshot } from "../../src/replication/Snapshot.js";

describe("Snapshot", () => {
  it("should create snapshot with data", () => {
    const snapshot = new Snapshot("snapshot-1", 100, { health: 100, position: { x: 0, y: 0 } });
    expect(snapshot.id).toBe("snapshot-1");
    expect(snapshot.tick).toBe(100);
    expect(snapshot.getData()).toEqual({ health: 100, position: { x: 0, y: 0 } });
  });

  it("should get tick", () => {
    const snapshot = new Snapshot("snapshot-1", 100);
    expect(snapshot.getTick()).toBe(100);
  });

  it("should get timestamp", () => {
    const snapshot = new Snapshot("snapshot-1", 100);
    expect(snapshot.getTimestamp()).toBeGreaterThan(0);
  });

  it("should calculate size", () => {
    const snapshot = new Snapshot("snapshot-1", 100, { health: 100 });
    expect(snapshot.getSize()).toBeGreaterThan(0);
  });

  it("should clone snapshot", () => {
    const snapshot = new Snapshot("snapshot-1", 100, { health: 100 });
    const cloned = snapshot.clone();
    expect(cloned.id).toBe(snapshot.id);
    expect(cloned.tick).toBe(snapshot.tick);
    expect(cloned.getData()).toEqual(snapshot.getData());
  });

  it("should serialize to JSON", () => {
    const snapshot = new Snapshot("snapshot-1", 100, { health: 100 });
    const json = snapshot.toJSON();
    expect(json).toHaveProperty("id");
    expect(json).toHaveProperty("tick");
    expect(json).toHaveProperty("data");
  });

  it("should deserialize from JSON", () => {
    const snapshot = new Snapshot("snapshot-1", 100);
    const json = { id: "snapshot-2", tick: 200, timestamp: Date.now(), data: { health: 50 }, size: 20 };
    snapshot.fromJSON(json);
    expect(snapshot.id).toBe("snapshot-2");
    expect(snapshot.tick).toBe(200);
    expect(snapshot.getData()).toEqual({ health: 50 });
  });
});
