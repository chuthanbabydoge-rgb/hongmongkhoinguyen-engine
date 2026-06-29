import { AnimationStateMachine } from "./AnimationStateMachine.js";
import { AnimatorState, AnimatorStateType } from "./AnimatorState.js";
import { AnimatorTransition } from "./AnimatorTransition.js";
import { AnimatorParameterType } from "./AnimationStateMachine.js";

export class AnimationStateMachineBuilder {
  private stateMachine: AnimationStateMachine;

  constructor() {
    this.stateMachine = new AnimationStateMachine();
  }

  static create(): AnimationStateMachineBuilder {
    return new AnimationStateMachineBuilder();
  }

  addState(name: string, type: AnimatorStateType = AnimatorStateType.Custom): AnimationStateMachineBuilder {
    const state = new AnimatorState(name, type);
    this.stateMachine.addState(state);
    return this;
  }

  addTransition(from: string, to: string, duration: number = 0.25): AnimationStateMachineBuilder {
    const transition = new AnimatorTransition(from, to);
    transition.setDuration(duration);
    this.stateMachine.addTransition(transition);
    return this;
  }

  addAnyStateTransition(to: string, duration: number = 0.25): AnimationStateMachineBuilder {
    const transition = new AnimatorTransition("AnyState", to);
    transition.setDuration(duration);
    this.stateMachine.addAnyStateTransition(transition);
    return this;
  }

  addParameter(name: string, type: AnimatorParameterType): AnimationStateMachineBuilder {
    this.stateMachine.addParameter(name, type);
    return this;
  }

  setDefaultState(state: string): AnimationStateMachineBuilder {
    this.stateMachine.setDefaultState(state);
    return this;
  }

  build(): AnimationStateMachine {
    return this.stateMachine.clone();
  }
}
