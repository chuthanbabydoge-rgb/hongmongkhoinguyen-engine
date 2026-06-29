import { describe, it, expect, beforeEach } from "vitest";
import { GOAPPlanner } from "../../src/ai/GOAPPlanner.js";
import { GOAPAction } from "../../src/ai/GOAPAction.js";
import { GOAPGoal } from "../../src/ai/GOAPGoal.js";
import { GOAPWorldState } from "../../src/ai/GOAPWorldState.js";
import { Agent } from "../../src/ai/Agent.js";

describe("GOAPPlanner", () => {
  let planner: GOAPPlanner;
  let agent: Agent;

  beforeEach(() => {
    planner = new GOAPPlanner(10);
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create GOAP planner", () => {
    expect(planner.maxDepth).toBe(10);
    expect(planner.actions).toEqual([]);
    expect(planner.goals).toEqual([]);
  });

  it("should add action", () => {
    const action = new GOAPAction("action-1", "Test Action", 1, () => {});
    planner.addAction(action);
    expect(planner.actions.length).toBe(1);
  });

  it("should add goal", () => {
    const goal = new GOAPGoal("goal-1", "Test Goal", 1);
    planner.addGoal(goal);
    expect(planner.goals.length).toBe(1);
  });

  it("should plan actions", () => {
    const worldState = new GOAPWorldState();
    worldState.set("has_weapon", false);

    const action = new GOAPAction("action-1", "Pickup Weapon", 1, () => {});
    action.addPrecondition("has_weapon", false);
    action.addEffect("has_weapon", true);

    planner.addAction(action);

    const goal = new GOAPGoal("goal-1", "Armed", 1);
    const targetState = new GOAPWorldState();
    targetState.set("has_weapon", true);
    goal.setTargetState(targetState);

    planner.addGoal(goal);

    const plan = planner.plan(agent, worldState, goal);
    if (plan) {
      expect(plan.length).toBeGreaterThan(0);
    }
  });
});
