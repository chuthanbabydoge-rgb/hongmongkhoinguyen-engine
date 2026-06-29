import { describe, it, expect, beforeEach } from "vitest";
import { UtilityAI } from "../../src/ai/UtilityAI.js";
import { UtilityAction } from "../../src/ai/UtilityAction.js";
import { UtilityConsideration } from "../../src/ai/UtilityConsideration.js";
import { UtilityCurve, CurveType } from "../../src/ai/UtilityCurve.js";
import { Agent } from "../../src/ai/Agent.js";

describe("UtilityAI", () => {
  let utilityAI: UtilityAI;
  let agent: Agent;

  beforeEach(() => {
    utilityAI = new UtilityAI();
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create utility AI", () => {
    expect(utilityAI.actions).toEqual([]);
    expect(utilityAI.enabled).toBe(true);
  });

  it("should add action", () => {
    const action = new UtilityAction("action-1", "Test Action", () => {});
    utilityAI.addAction(action);
    expect(utilityAI.actions.length).toBe(1);
  });

  it("should remove action", () => {
    const action = new UtilityAction("action-1", "Test Action", () => {});
    utilityAI.addAction(action);
    utilityAI.removeAction(action);
    expect(utilityAI.actions.length).toBe(0);
  });

  it("should evaluate best action", () => {
    const curve = new UtilityCurve(CurveType.Linear);
    const consideration = new UtilityConsideration("cons-1", "Test", () => 0.5, curve);
    const action = new UtilityAction("action-1", "Test Action", () => {});
    action.addConsideration(consideration);
    utilityAI.addAction(action);

    const bestAction = utilityAI.evaluate(agent);
    expect(bestAction).toBe(action);
  });

  it("should enable and disable utility AI", () => {
    utilityAI.setEnabled(false);
    expect(utilityAI.isEnabled()).toBe(false);
    utilityAI.setEnabled(true);
    expect(utilityAI.isEnabled()).toBe(true);
  });
});
