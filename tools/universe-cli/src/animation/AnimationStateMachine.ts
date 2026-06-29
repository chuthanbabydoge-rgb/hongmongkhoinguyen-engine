import { AnimatorState } from "./AnimatorState.js";
import { AnimatorTransition } from "./AnimatorTransition.js";
import { AnimatorParameter } from "./AnimatorParameter.js";

export class AnimationStateMachine {
  private states: Map<string, AnimatorState> = new Map();
  private transitions: AnimatorTransition[] = [];
  private parameters: Map<string, AnimatorParameter> = new Map();
  private currentState: string | null = null;
  private defaultState: string | null = null;
  private anyStateTransitions: AnimatorTransition[] = [];

  constructor() {
    this.currentState = null;
    this.defaultState = null;
  }

  addState(state: AnimatorState): void {
    this.states.set(state.name, state);
    if (this.defaultState === null) {
      this.defaultState = state.name;
    }
  }

  getState(name: string): AnimatorState | undefined {
    return this.states.get(name);
  }

  removeState(name: string): void {
    this.states.delete(name);
    this.transitions = this.transitions.filter(t => t.sourceState !== name && t.destinationState !== name);
    if (this.defaultState === name) {
      this.defaultState = this.states.size > 0 ? Array.from(this.states.keys())[0] : null;
    }
  }

  getStates(): AnimatorState[] {
    return Array.from(this.states.values());
  }

  addTransition(transition: AnimatorTransition): void {
    this.transitions.push(transition);
  }

  removeTransition(transition: AnimatorTransition): void {
    const index = this.transitions.indexOf(transition);
    if (index !== -1) {
      this.transitions.splice(index, 1);
    }
  }

  getTransitions(): AnimatorTransition[] {
    return [...this.transitions];
  }

  getTransitionsFrom(state: string): AnimatorTransition[] {
    return this.transitions.filter(t => t.sourceState === state);
  }

  getTransitionsTo(state: string): AnimatorTransition[] {
    return this.transitions.filter(t => t.destinationState === state);
  }

  addAnyStateTransition(transition: AnimatorTransition): void {
    this.anyStateTransitions.push(transition);
  }

  getAnyStateTransitions(): AnimatorTransition[] {
    return [...this.anyStateTransitions];
  }

  addParameter(name: string, type: AnimatorParameterType): void {
    this.parameters.set(name, new AnimatorParameter(name, type));
  }

  getParameter(name: string): AnimatorParameter | undefined {
    return this.parameters.get(name);
  }

  removeParameter(name: string): void {
    this.parameters.delete(name);
  }

  getParameters(): AnimatorParameter[] {
    return Array.from(this.parameters.values());
  }

  setCurrentState(state: string): void {
    if (this.states.has(state)) {
      this.currentState = state;
    }
  }

  getCurrentState(): string | null {
    return this.currentState;
  }

  setDefaultState(state: string): void {
    if (this.states.has(state)) {
      this.defaultState = state;
    }
  }

  getDefaultState(): string | null {
    return this.defaultState;
  }

  update(deltaTime: number): void {
    if (!this.currentState) {
      this.currentState = this.defaultState;
      return;
    }

    this.checkTransitions();
  }

  private checkTransitions(): void {
    if (!this.currentState) {
      return;
    }

    const parameters = new Map<string, AnimatorParameter>();
    for (const param of this.parameters.values()) {
      parameters.set(param.name, param);
    }
    
    const allTransitions = [
      ...this.getTransitionsFrom(this.currentState),
      ...this.anyStateTransitions
    ];

    for (const transition of allTransitions) {
      if (transition.evaluate(parameters)) {
        const exitTime = transition.getExitTime();
        if (!transition.shouldExit() || this.canExit()) {
          this.currentState = transition.destinationState;
          break;
        }
      }
    }
  }

  private canExit(): boolean {
    return true;
  }

  clone(): AnimationStateMachine {
    const clone = new AnimationStateMachine();
    for (const state of this.states.values()) {
      clone.addState(state.clone());
    }
    for (const transition of this.transitions) {
      clone.addTransition(transition.clone());
    }
    for (const transition of this.anyStateTransitions) {
      clone.addAnyStateTransition(transition.clone());
    }
    for (const parameter of this.parameters.values()) {
      clone.parameters.set(parameter.name, parameter.clone());
    }
    clone.currentState = this.currentState;
    clone.defaultState = this.defaultState;
    return clone;
  }
}

export enum AnimatorParameterType {
  Bool = "bool",
  Int = "int",
  Float = "float",
  Trigger = "trigger"
}
