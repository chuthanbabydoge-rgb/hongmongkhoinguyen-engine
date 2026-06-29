import { describe, it, expect, beforeEach } from "vitest";
import { BehaviorTree } from "../../src/ai/BehaviorTree.js";
import { BehaviorSequence } from "../../src/ai/BehaviorSequence.js";
import { BehaviorAction } from "../../src/ai/BehaviorAction.js";
import { Agent } from "../../src/ai/Agent.js";
import { NodeStatus } from "../../src/ai/BehaviorNode.js";

describe("BehaviorTree", () => {
  let tree: BehaviorTree;
  let agent: Agent;

  beforeEach(() => {
    tree = new BehaviorTree("tree-1", "Test Tree");
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create behavior tree with correct properties", () => {
    expect(tree.id).toBe("tree-1");
    expect(tree.name).toBe("Test Tree");
    expect(tree.root).toBe(null);
    expect(tree.enabled).toBe(true);
  });

  it("should set root node", () => {
    const sequence = new BehaviorSequence("seq-1", "Sequence");
    tree.setRoot(sequence);
    expect(tree.root).toBe(sequence);
  });

  it("should tick behavior tree", () => {
    const action = new BehaviorAction("action-1", "Action", () => NodeStatus.Success);
    tree.setRoot(action);
    const status = tree.tick(agent, 0.016);
    expect(status).toBe(NodeStatus.Success);
    expect(tree.tickCount).toBe(1);
  });

  it("should enable and disable tree", () => {
    tree.setEnabled(false);
    expect(tree.isEnabled()).toBe(false);
    tree.setEnabled(true);
    expect(tree.isEnabled()).toBe(true);
  });

  it("should clone behavior tree", () => {
    const action = new BehaviorAction("action-1", "Action", () => NodeStatus.Success);
    tree.setRoot(action);
    const clone = tree.clone();
    expect(clone.id).toBe(tree.id);
    expect(clone.name).toBe(tree.name);
  });
});
