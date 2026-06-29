export enum AIType {
  BehaviorTree = "behavior_tree",
  StateMachine = "state_machine",
  UtilityAI = "utility_ai",
  GOAP = "goap",
  Navigation = "navigation",
  Steering = "steering",
  Crowd = "crowd",
  Perception = "perception",
  Custom = "custom"
}

export enum AIState {
  Idle = "idle",
  Active = "active",
  Paused = "paused",
  Stopped = "stopped",
  Error = "error"
}

export enum AIPriority {
  Critical = 0,
  High = 1,
  Medium = 2,
  Low = 3,
  Background = 4
}

export class AI {
  id: string;
  name: string;
  type: AIType;
  state: AIState;
  priority: AIPriority;
  enabled: boolean;
  updateInterval: number;
  lastUpdateTime: number;

  constructor(id: string, name: string, type: AIType) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.state = AIState.Idle;
    this.priority = AIPriority.Medium;
    this.enabled = true;
    this.updateInterval = 0.016; // 60 FPS default
    this.lastUpdateTime = 0;
  }

  start(): void {
    if (this.enabled) {
      this.state = AIState.Active;
    }
  }

  stop(): void {
    this.state = AIState.Stopped;
  }

  pause(): void {
    if (this.state === AIState.Active) {
      this.state = AIState.Paused;
    }
  }

  resume(): void {
    if (this.state === AIState.Paused) {
      this.state = AIState.Active;
    }
  }

  update(deltaTime: number): void {
    if (!this.enabled || this.state !== AIState.Active) {
      return;
    }

    const currentTime = Date.now();
    if (currentTime - this.lastUpdateTime < this.updateInterval * 1000) {
      return;
    }

    this.lastUpdateTime = currentTime;
    this.onUpdate(deltaTime);
  }

  protected onUpdate(deltaTime: number): void {
    // Override in subclasses
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
    if (!enabled) {
      this.stop();
    }
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  setPriority(priority: AIPriority): void {
    this.priority = priority;
  }

  getPriority(): AIPriority {
    return this.priority;
  }

  setUpdateInterval(interval: number): void {
    this.updateInterval = Math.max(0.001, interval);
  }

  getUpdateInterval(): number {
    return this.updateInterval;
  }

  getState(): AIState {
    return this.state;
  }

  clone(): AI {
    const clone = new AI(this.id, this.name, this.type);
    clone.state = this.state;
    clone.priority = this.priority;
    clone.enabled = this.enabled;
    clone.updateInterval = this.updateInterval;
    return clone;
  }
}
