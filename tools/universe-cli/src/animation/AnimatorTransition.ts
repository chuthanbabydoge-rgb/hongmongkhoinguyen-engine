import { AnimatorParameter } from "./AnimatorParameter.js";

export enum TransitionInterruptSource {
  None = "none",
  CurrentState = "current_state",
  NextState = "next_state",
  CurrentStateThenNextState = "current_state_then_next_state",
  AnyState = "any_state"
}

export class AnimatorTransition {
  sourceState: string;
  destinationState: string;
  duration: number;
  exitTime: number;
  conditions: TransitionCondition[];
  hasExitTime: boolean;
  canTransitionToSelf: boolean;
  interruptSource: TransitionInterruptSource;
  priority: number;
  fixedDuration: boolean;

  constructor(sourceState: string, destinationState: string) {
    this.sourceState = sourceState;
    this.destinationState = destinationState;
    this.duration = 0.25;
    this.exitTime = 0.9;
    this.conditions = [];
    this.hasExitTime = true;
    this.canTransitionToSelf = false;
    this.interruptSource = TransitionInterruptSource.None;
    this.priority = 0;
    this.fixedDuration = true;
  }

  addCondition(condition: TransitionCondition): void {
    this.conditions.push(condition);
  }

  removeCondition(index: number): void {
    if (index >= 0 && index < this.conditions.length) {
      this.conditions.splice(index, 1);
    }
  }

  getConditions(): TransitionCondition[] {
    return [...this.conditions];
  }

  setDuration(duration: number): void {
    this.duration = Math.max(0, duration);
  }

  getDuration(): number {
    return this.duration;
  }

  setExitTime(time: number): void {
    this.exitTime = Math.max(0, Math.min(1, time));
  }

  getExitTime(): number {
    return this.exitTime;
  }

  setHasExitTime(has: boolean): void {
    this.hasExitTime = has;
  }

  shouldExit(): boolean {
    return this.hasExitTime;
  }

  setCanTransitionToSelf(can: boolean): void {
    this.canTransitionToSelf = can;
  }

  canSelfTransition(): boolean {
    return this.canTransitionToSelf;
  }

  setInterruptSource(source: TransitionInterruptSource): void {
    this.interruptSource = source;
  }

  getInterruptSource(): TransitionInterruptSource {
    return this.interruptSource;
  }

  setPriority(priority: number): void {
    this.priority = priority;
  }

  getPriority(): number {
    return this.priority;
  }

  setFixedDuration(fixed: boolean): void {
    this.fixedDuration = fixed;
  }

  isFixedDuration(): boolean {
    return this.fixedDuration;
  }

  evaluate(parameters: Map<string, AnimatorParameter>): boolean {
    if (this.conditions.length === 0) {
      return true;
    }

    return this.conditions.every(condition => condition.evaluate(parameters));
  }

  clone(): AnimatorTransition {
    const clone = new AnimatorTransition(this.sourceState, this.destinationState);
    clone.duration = this.duration;
    clone.exitTime = this.exitTime;
    clone.hasExitTime = this.hasExitTime;
    clone.canTransitionToSelf = this.canTransitionToSelf;
    clone.interruptSource = this.interruptSource;
    clone.priority = this.priority;
    clone.fixedDuration = this.fixedDuration;
    clone.conditions = this.conditions.map(c => c.clone());
    return clone;
  }
}

export class TransitionCondition {
  parameter: string;
  mode: ConditionMode;
  threshold: number;
  trigger: boolean;

  constructor(parameter: string, mode: ConditionMode, threshold: number = 0) {
    this.parameter = parameter;
    this.mode = mode;
    this.threshold = threshold;
    this.trigger = false;
  }

  setTrigger(trigger: boolean): void {
    this.trigger = trigger;
  }

  evaluate(parameters: Map<string, AnimatorParameter>): boolean {
    const param = parameters.get(this.parameter);
    if (!param) {
      return false;
    }

    switch (this.mode) {
      case ConditionMode.If:
        return param.getBool();
      case ConditionMode.IfNot:
        return !param.getBool();
      case ConditionMode.Greater:
        return param.getFloat() > this.threshold;
      case ConditionMode.Less:
        return param.getFloat() < this.threshold;
      case ConditionMode.Equals:
        return Math.abs(param.getFloat() - this.threshold) < 0.0001;
      case ConditionMode.NotEquals:
        return Math.abs(param.getFloat() - this.threshold) >= 0.0001;
      case ConditionMode.Trigger:
        return param.getTrigger();
      default:
        return false;
    }
  }

  clone(): TransitionCondition {
    const clone = new TransitionCondition(this.parameter, this.mode, this.threshold);
    clone.trigger = this.trigger;
    return clone;
  }
}

export enum ConditionMode {
  If = "if",
  IfNot = "if_not",
  Greater = "greater",
  Less = "less",
  Equals = "equals",
  NotEquals = "not_equals",
  Trigger = "trigger"
}
