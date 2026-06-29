import { AnimatorState, AnimatorStateType } from "./AnimatorState.js";
import { AnimatorTransition } from "./AnimatorTransition.js";
import { AnimatorParameter, AnimatorParameterType } from "./AnimatorParameter.js";
import { AnimationLayer } from "./AnimationLayer.js";

export class AnimatorController {
  private states: Map<string, AnimatorState> = new Map();
  private transitions: AnimatorTransition[] = [];
  private parameters: Map<string, AnimatorParameter> = new Map();
  private layers: AnimationLayer[] = [];
  private defaultState: string | null = null;

  constructor() {
    this.addLayer(new AnimationLayer("Base Layer", 0));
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

  setBool(name: string, value: boolean): void {
    const param = this.parameters.get(name);
    if (param) {
      param.setBool(value);
    }
  }

  setInt(name: string, value: number): void {
    const param = this.parameters.get(name);
    if (param) {
      param.setInt(value);
    }
  }

  setFloat(name: string, value: number): void {
    const param = this.parameters.get(name);
    if (param) {
      param.setFloat(value);
    }
  }

  setTrigger(name: string): void {
    const param = this.parameters.get(name);
    if (param) {
      param.setTrigger();
    }
  }

  resetTrigger(name: string): void {
    const param = this.parameters.get(name);
    if (param) {
      param.resetTrigger();
    }
  }

  addLayer(layer: AnimationLayer): void {
    this.layers.push(layer);
  }

  removeLayer(index: number): void {
    if (index >= 0 && index < this.layers.length) {
      this.layers.splice(index, 1);
    }
  }

  getLayers(): AnimationLayer[] {
    return [...this.layers];
  }

  getLayer(index: number): AnimationLayer | undefined {
    return this.layers[index];
  }

  setDefaultState(state: string): void {
    if (this.states.has(state)) {
      this.defaultState = state;
    }
  }

  getDefaultState(): string | null {
    return this.defaultState;
  }

  clone(): AnimatorController {
    const clone = new AnimatorController();
    for (const state of this.states.values()) {
      clone.addState(state.clone());
    }
    for (const transition of this.transitions) {
      clone.addTransition(transition.clone());
    }
    for (const parameter of this.parameters.values()) {
      clone.parameters.set(parameter.name, parameter.clone());
    }
    clone.layers = this.layers.map(l => l.clone());
    clone.defaultState = this.defaultState;
    return clone;
  }
}
