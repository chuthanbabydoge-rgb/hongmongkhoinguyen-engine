import { describe, it, expect, beforeEach } from "vitest";
import { CrowdManager } from "../../src/ai/CrowdManager.js";
import { CrowdAgent } from "../../src/ai/CrowdAgent.js";
import { Agent } from "../../src/ai/Agent.js";

describe("CrowdManager", () => {
  let manager: CrowdManager;
  let agent: Agent;

  beforeEach(() => {
    manager = new CrowdManager("manager-1", "Test Manager", 100);
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create crowd manager", () => {
    expect(manager.id).toBe("manager-1");
    expect(manager.name).toBe("Test Manager");
    expect(manager.maxAgents).toBe(100);
  });

  it("should add crowd agent", () => {
    const crowdAgent = new CrowdAgent("crowd-1", agent);
    manager.addAgent(crowdAgent);
    expect(manager.agents.length).toBe(1);
  });

  it("should remove crowd agent", () => {
    const crowdAgent = new CrowdAgent("crowd-1", agent);
    manager.addAgent(crowdAgent);
    manager.removeAgent(crowdAgent);
    expect(manager.agents.length).toBe(0);
  });

  it("should update crowd", () => {
    const crowdAgent = new CrowdAgent("crowd-1", agent);
    manager.addAgent(crowdAgent);
    expect(() => manager.update(0.016)).not.toThrow();
  });
});

describe("CrowdAgent", () => {
  let agent: Agent;
  let crowdAgent: CrowdAgent;

  beforeEach(() => {
    agent = new Agent("agent-1", "Test Agent");
    crowdAgent = new CrowdAgent("crowd-1", agent);
  });

  it("should create crowd agent", () => {
    expect(crowdAgent.id).toBe("crowd-1");
    expect(crowdAgent.owner).toBe(agent);
  });

  it("should get position from owner", () => {
    agent.setPosition(10, 20, 30);
    expect(crowdAgent.getPosition()).toEqual({ x: 10, y: 20, z: 30 });
  });

  it("should get velocity from owner", () => {
    agent.setVelocity(1, 2, 3);
    expect(crowdAgent.getVelocity()).toEqual({ x: 1, y: 2, z: 3 });
  });

  it("should enable and disable", () => {
    crowdAgent.setEnabled(false);
    expect(crowdAgent.isEnabled()).toBe(false);
    crowdAgent.setEnabled(true);
    expect(crowdAgent.isEnabled()).toBe(true);
  });
});
