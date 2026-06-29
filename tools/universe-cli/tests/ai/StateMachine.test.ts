import { describe, it, expect, beforeEach } from "vitest";
import { StateMachine } from "../../src/ai/StateMachine.js";
import { State } from "../../src/ai/State.js";
import { Transition } from "../../src/ai/Transition.js";
import { Agent } from "../../src/ai/Agent.js";

describe("StateMachine", () => {
  let machine: StateMachine;
  let agent: Agent;

  beforeEach(() => {
    machine = new StateMachine("sm-1", "Test Machine");
    agent = new Agent("agent-1", "Test Agent");
  });

  it("should create state machine with correct properties", () => {
    expect(machine.id).toBe("sm-1");
    expect(machine.name).toBe("Test Machine");
    expect(machine.enabled).toBe(true);
  });

  it("should add state", () => {
    const state = new State("state-1", "Idle");
    machine.addState(state);
    expect(machine.hasState("state-1")).toBe(true);
  });

  it("should set initial state", () => {
    const state = new State("state-1", "Idle");
    machine.addState(state);
    machine.setInitialState("state-1");
    expect(machine.currentState).toBe(state);
  });

  it("should add transition", () => {
    const state1 = new State("state-1", "Idle");
    const state2 = new State("state-2", "Active");
    machine.addState(state1);
    machine.addState(state2);

    const transition = new Transition("trans-1", "ToActive", "state-1", "state-2", () => true);
    machine.addTransition(transition);

    expect(machine.hasTransition("trans-1")).toBe(true);
  });

  it("should update state machine", () => {
    const state1 = new State("state-1", "Idle");
    const state2 = new State("state-2", "Active");
    machine.addState(state1);
    machine.addState(state2);
    machine.setInitialState("state-1");

    const transition = new Transition("trans-1", "ToActive", "state-1", "state-2", () => true);
    machine.addTransition(transition);

    machine.update(agent, 0.016);
    expect(machine.currentState?.id).toBe("state-2");
  });

  it("should enable and disable state machine", () => {
    machine.setEnabled(false);
    expect(machine.isEnabled()).toBe(false);
    machine.setEnabled(true);
    expect(machine.isEnabled()).toBe(true);
  });
});
