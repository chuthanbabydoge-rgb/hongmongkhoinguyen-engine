import { Agent } from "./Agent.js";
import { State } from "./State.js";
import { Transition } from "./Transition.js";

export class StateMachine {
  id: string;
  name: string;
  currentState: State | null;
  states: Map<string, State>;
  transitions: Transition[];
  enabled: boolean;
  globalState: State | null;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.currentState = null;
    this.states = new Map();
    this.transitions = [];
    this.enabled = true;
    this.globalState = null;
  }

  addState(state: State): void {
    this.states.set(state.id, state);
  }

  removeState(stateId: string): void {
    this.states.delete(stateId);
  }

  getState(stateId: string): State | null {
    return this.states.get(stateId) || null;
  }

  getAllStates(): State[] {
    return Array.from(this.states.values());
  }

  addTransition(transition: Transition): void {
    this.transitions.push(transition);
  }

  removeTransition(transition: Transition): void {
    const index = this.transitions.indexOf(transition);
    if (index > -1) {
      this.transitions.splice(index, 1);
    }
  }

  getTransitions(): Transition[] {
    return [...this.transitions];
  }

  setCurrentState(state: State): void {
    if (this.currentState) {
      this.currentState.onExit();
    }
    this.currentState = state;
    if (this.currentState) {
      this.currentState.onEnter();
    }
  }

  getCurrentState(): State | null {
    return this.currentState;
  }

  setGlobalState(state: State): void {
    this.globalState = state;
  }

  getGlobalState(): State | null {
    return this.globalState;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  update(agent: Agent, deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    if (this.globalState) {
      this.globalState.update(agent, deltaTime);
    }

    if (this.currentState) {
      this.currentState.update(agent, deltaTime);
    }

    this.checkTransitions(agent);
  }

  private checkTransitions(agent: Agent): void {
    if (!this.currentState) {
      return;
    }

    for (const transition of this.transitions) {
      if (transition.fromState === this.currentState.id && transition.shouldTrigger(agent)) {
        const targetState = this.getState(transition.toState);
        if (targetState) {
          this.setCurrentState(targetState);
          break;
        }
      }
    }
  }

  clone(): StateMachine {
    const clone = new StateMachine(this.id, this.name);
    this.states.forEach((state, id) => {
      clone.addState(state.clone());
    });
    clone.transitions = this.transitions.map(t => t.clone());
    clone.enabled = this.enabled;
    clone.globalState = this.globalState ? this.globalState.clone() : null;
    return clone;
  }
}
