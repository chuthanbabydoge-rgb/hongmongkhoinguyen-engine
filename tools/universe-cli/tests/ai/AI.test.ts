import { describe, it, expect, beforeEach } from "vitest";
import { AI, AIType, AIState, AIPriority } from "../../src/ai/AI.js";

describe("AI", () => {
  let ai: AI;

  beforeEach(() => {
    ai = new AI("test-id", "test-ai", AIType.BehaviorTree);
  });

  it("should create AI with correct properties", () => {
    expect(ai.id).toBe("test-id");
    expect(ai.name).toBe("test-ai");
    expect(ai.type).toBe(AIType.BehaviorTree);
    expect(ai.state).toBe(AIState.Idle);
    expect(ai.enabled).toBe(true);
  });

  it("should start AI", () => {
    ai.start();
    expect(ai.state).toBe(AIState.Active);
  });

  it("should stop AI", () => {
    ai.start();
    ai.stop();
    expect(ai.state).toBe(AIState.Stopped);
  });

  it("should pause AI", () => {
    ai.start();
    ai.pause();
    expect(ai.state).toBe(AIState.Paused);
  });

  it("should resume AI", () => {
    ai.start();
    ai.pause();
    ai.resume();
    expect(ai.state).toBe(AIState.Active);
  });

  it("should set and get priority", () => {
    ai.priority = AIPriority.High;
    expect(ai.priority).toBe(AIPriority.High);
  });

  it("should enable and disable AI", () => {
    ai.setEnabled(false);
    expect(ai.isEnabled()).toBe(false);
    ai.setEnabled(true);
    expect(ai.isEnabled()).toBe(true);
  });
});
