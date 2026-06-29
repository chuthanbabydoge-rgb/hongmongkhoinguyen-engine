import { AvatarMask } from "./AvatarMask.js";
import { AnimatorState } from "./AnimatorState.js";

export class AnimationLayer {
  name: string;
  weight: number;
  mask: AvatarMask | null;
  blendingMode: LayerBlendingMode;
  states: Map<string, AnimatorState> = new Map();
  defaultState: string | null = null;

  constructor(name: string, weight: number) {
    this.name = name;
    this.weight = weight;
    this.mask = null;
    this.blendingMode = LayerBlendingMode.Override;
  }

  setWeight(weight: number): void {
    this.weight = Math.max(0, Math.min(1, weight));
  }

  getWeight(): number {
    return this.weight;
  }

  setMask(mask: AvatarMask | null): void {
    this.mask = mask;
  }

  getMask(): AvatarMask | null {
    return this.mask;
  }

  setBlendingMode(mode: LayerBlendingMode): void {
    this.blendingMode = mode;
  }

  getBlendingMode(): LayerBlendingMode {
    return this.blendingMode;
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
    if (this.defaultState === name) {
      this.defaultState = this.states.size > 0 ? Array.from(this.states.keys())[0] : null;
    }
  }

  getStates(): AnimatorState[] {
    return Array.from(this.states.values());
  }

  setDefaultState(state: string): void {
    if (this.states.has(state)) {
      this.defaultState = state;
    }
  }

  getDefaultState(): string | null {
    return this.defaultState;
  }

  clone(): AnimationLayer {
    const clone = new AnimationLayer(this.name, this.weight);
    clone.mask = this.mask ? this.mask.clone() : null;
    clone.blendingMode = this.blendingMode;
    for (const state of this.states.values()) {
      clone.addState(state.clone());
    }
    clone.defaultState = this.defaultState;
    return clone;
  }
}

export enum LayerBlendingMode {
  Override = "override",
  Additive = "additive"
}

export enum LayerType {
  Base = "base",
  UpperBody = "upper_body",
  LowerBody = "lower_body",
  Face = "face",
  Hands = "hands",
  Weapon = "weapon",
  Additive = "additive",
  Override = "override"
}
