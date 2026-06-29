import { describe, it, expect } from "vitest";
import { DeltaCompression } from "../../src/replication/DeltaCompression.js";

describe("DeltaCompression", () => {
  it("should compute delta between states", () => {
    const previous = { health: 100, position: { x: 0, y: 0 } };
    const current = { health: 90, position: { x: 10, y: 5 } };
    const delta = DeltaCompression.computeDelta(previous, current);
    expect(delta).toHaveProperty("health");
    expect(delta).toHaveProperty("position");
  });

  it("should apply delta to base state", () => {
    const base = { health: 100, position: { x: 0, y: 0 } };
    const delta = { health: { old: 100, new: 90 }, position: { old: { x: 0, y: 0 }, new: { x: 10, y: 5 } } };
    const result = DeltaCompression.applyDelta(base, delta);
    expect(result.health).toBe(90);
    expect(result.position).toEqual({ x: 10, y: 5 });
  });

  it("should handle deleted properties", () => {
    const base = { health: 100, position: { x: 0, y: 0 } };
    const delta = { position: { old: { x: 0, y: 0 }, new: undefined } };
    const result = DeltaCompression.applyDelta(base, delta);
    expect(result).not.toHaveProperty("position");
  });

  it("should estimate data size", () => {
    const data = { health: 100, position: { x: 0, y: 0 } };
    const size = DeltaCompression.estimateSize(data);
    expect(size).toBeGreaterThan(0);
  });

  it("should estimate delta size", () => {
    const delta = { health: { old: 100, new: 90 } };
    const size = DeltaCompression.estimateDeltaSize(delta);
    expect(size).toBeGreaterThan(0);
  });

  it("should determine if delta should be used", () => {
    const fullSize = 1000;
    const deltaSize = 200;
    const shouldUse = DeltaCompression.shouldUseDelta(fullSize, deltaSize);
    expect(shouldUse).toBe(true);
  });

  it("should not use delta when ratio is too high", () => {
    const fullSize = 1000;
    const deltaSize = 800;
    const shouldUse = DeltaCompression.shouldUseDelta(fullSize, deltaSize);
    expect(shouldUse).toBe(false);
  });

  it("should not use delta when full size is zero", () => {
    const fullSize = 0;
    const deltaSize = 100;
    const shouldUse = DeltaCompression.shouldUseDelta(fullSize, deltaSize);
    expect(shouldUse).toBe(false);
  });
});
