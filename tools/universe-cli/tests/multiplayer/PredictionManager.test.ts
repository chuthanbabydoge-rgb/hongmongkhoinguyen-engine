import { describe, it, expect, beforeEach } from "vitest";
import { PredictionManager } from "../../src/multiplayer/PredictionManager.js";

describe("PredictionManager", () => {
  let predictionManager: PredictionManager;

  beforeEach(() => {
    predictionManager = new PredictionManager(true, 100);
  });

  it("should be enabled by default", () => {
    expect(predictionManager.isEnabled()).toBe(true);
  });

  it("should set enabled state", () => {
    predictionManager.setEnabled(false);
    expect(predictionManager.isEnabled()).toBe(false);
  });

  it("should predict when enabled", () => {
    predictionManager.predict({ input: "test" });
    expect(predictionManager.getPredictionCount()).toBe(1);
  });

  it("should not predict when disabled", () => {
    predictionManager.setEnabled(false);
    predictionManager.predict({ input: "test" });
    expect(predictionManager.getPredictionCount()).toBe(0);
  });

  it("should get prediction by index", () => {
    predictionManager.predict({ input: "test" });
    const prediction = predictionManager.getPrediction(0);
    expect(prediction).toBeDefined();
    expect(prediction.input).toEqual({ input: "test" });
    expect(prediction.timestamp).toBeTypeOf("number");
  });

  it("should clear predictions", () => {
    predictionManager.predict({ input: "test" });
    predictionManager.clear();
    expect(predictionManager.getPredictionCount()).toBe(0);
  });

  it("should set max buffer size", () => {
    predictionManager.setMaxBufferSize(50);
    expect(predictionManager.getMaxBufferSize()).toBe(50);
  });
});
