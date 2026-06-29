import { describe, it, expect, beforeEach } from "vitest";
import { Agent } from "../../src/ai/Agent.js";
import { AIType } from "../../src/ai/AI.js";
import { Brain } from "../../src/ai/Brain.js";
import { Blackboard } from "../../src/ai/Blackboard.js";

describe("Agent", () => {
  let agent: Agent;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create agent with correct properties", () => {
    expect(agent.id).toBe("agent-1");
    expect(agent.name).toBe("Test Agent");
    expect(agent.type).toBe(AIType.BehaviorTree);
    expect(agent.position).toEqual({ x: 0, y: 0, z: 0 });
    expect(agent.velocity).toEqual({ x: 0, y: 0, z: 0 });
  });

  it("should set and get position", () => {
    const newPos = { x: 10, y: 20, z: 30 };
    agent.setPosition(newPos.x, newPos.y, newPos.z);
    expect(agent.getPosition()).toEqual(newPos);
  });

  it("should set and get velocity", () => {
    const newVel = { x: 1, y: 2, z: 3 };
    agent.setVelocity(newVel.x, newVel.y, newVel.z);
    expect(agent.getVelocity()).toEqual(newVel);
  });

  it("should set and get rotation", () => {
    const newRot = { x: 45, y: 90, z: 0 };
    agent.setRotation(newRot.x, newRot.y, newRot.z);
    expect(agent.getRotation()).toEqual(newRot);
  });

  it("should have brain and blackboard", () => {
    expect(agent.brain).toBeInstanceOf(Brain);
    expect(agent.blackboard).toBeInstanceOf(Blackboard);
  });

  it("should clone agent", () => {
    agent.setPosition(10, 20, 30);
    const clone = agent.clone();
    expect(clone.id).toBe(agent.id);
    expect(clone.getPosition()).toEqual(agent.getPosition());
  });
});
