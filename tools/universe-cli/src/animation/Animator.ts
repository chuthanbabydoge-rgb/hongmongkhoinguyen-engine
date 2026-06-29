import { EventEmitter } from "events";
import { AnimatorController } from "./AnimatorController.js";
import { AnimatorState } from "./AnimatorState.js";
import { AnimationPose } from "./AnimationPose.js";
import { AnimationLogger } from "./AnimationLogger.js";

export class Animator extends EventEmitter {
  private controller: AnimatorController;
  private currentState: string | null = null;
  private normalizedTime: number = 0;
  private playbackSpeed: number = 1.0;
  private logger: AnimationLogger;
  private enabled: boolean = true;

  constructor(controller: AnimatorController) {
    super();
    this.controller = controller;
    this.logger = new AnimationLogger();
    const defaultState = controller.getDefaultState();
    if (defaultState) {
      this.currentState = defaultState;
    }
  }

  setController(controller: AnimatorController): void {
    this.controller = controller;
    const defaultState = controller.getDefaultState();
    if (defaultState) {
      this.currentState = defaultState;
    }
  }

  getController(): AnimatorController {
    return this.controller;
  }

  getCurrentState(): string | null {
    return this.currentState;
  }

  getCurrentStateObject(): AnimatorState | undefined {
    if (this.currentState) {
      return this.controller.getState(this.currentState);
    }
    return undefined;
  }

  getCurrentClip(): string | null {
    const state = this.getCurrentStateObject();
    return state?.motion?.id || null;
  }

  getRemainingTime(): number {
    const state = this.getCurrentStateObject();
    if (state?.motion) {
      return state.motion.duration * (1 - this.normalizedTime);
    }
    return 0;
  }

  getNormalizedTime(): number {
    return this.normalizedTime;
  }

  setNormalizedTime(time: number): void {
    this.normalizedTime = Math.max(0, Math.min(1, time));
  }

  setPlaybackSpeed(speed: number): void {
    this.playbackSpeed = Math.max(0, speed);
  }

  getPlaybackSpeed(): number {
    return this.playbackSpeed;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  play(stateName: string): void {
    if (this.controller.getState(stateName)) {
      this.currentState = stateName;
      this.normalizedTime = 0;
      this.emit("stateChanged", stateName);
      this.logger.info(`Playing state: ${stateName}`);
    }
  }

  pause(): void {
    this.playbackSpeed = 0;
    this.emit("paused");
    this.logger.info("Animation paused");
  }

  resume(): void {
    this.playbackSpeed = 1.0;
    this.emit("resumed");
    this.logger.info("Animation resumed");
  }

  stop(): void {
    this.normalizedTime = 0;
    this.playbackSpeed = 0;
    this.emit("stopped");
    this.logger.info("Animation stopped");
  }

  crossFade(stateName: string, duration: number): void {
    if (this.controller.getState(stateName)) {
      this.currentState = stateName;
      this.normalizedTime = 0;
      this.emit("crossFade", { stateName, duration });
      this.logger.info(`Cross-fading to state: ${stateName} over ${duration}s`);
    }
  }

  setBool(name: string, value: boolean): void {
    this.controller.setBool(name, value);
  }

  setInt(name: string, value: number): void {
    this.controller.setInt(name, value);
  }

  setFloat(name: string, value: number): void {
    this.controller.setFloat(name, value);
  }

  setTrigger(name: string): void {
    this.controller.setTrigger(name);
  }

  resetTrigger(name: string): void {
    this.controller.resetTrigger(name);
  }

  getBool(name: string): boolean {
    const param = this.controller.getParameter(name);
    return param?.getBool() || false;
  }

  getInt(name: string): number {
    const param = this.controller.getParameter(name);
    return param?.getInt() || 0;
  }

  getFloat(name: string): number {
    const param = this.controller.getParameter(name);
    return param?.getFloat() || 0;
  }

  getLayerWeight(layerIndex: number): number {
    const layer = this.controller.getLayer(layerIndex);
    return layer?.getWeight() || 0;
  }

  setLayerWeight(layerIndex: number, weight: number): void {
    const layer = this.controller.getLayer(layerIndex);
    if (layer) {
      layer.setWeight(weight);
    }
  }

  update(deltaTime: number): void {
    if (!this.enabled || this.playbackSpeed === 0) {
      return;
    }

    const state = this.getCurrentStateObject();
    if (state?.motion) {
      const effectiveSpeed = state.getEffectiveSpeed() * this.playbackSpeed;
      const delta = (deltaTime * effectiveSpeed) / state.motion.duration;
      this.normalizedTime += delta;

      if (this.normalizedTime >= 1) {
        if (state.motion.loop) {
          this.normalizedTime = this.normalizedTime % 1;
        } else {
          this.normalizedTime = 1;
        }
      }

      this.checkTransitions();
    }
  }

  private checkTransitions(): void {
    if (!this.currentState) {
      return;
    }

    const transitions = this.controller.getTransitionsFrom(this.currentState);
    const parameters = new Map(this.controller.getParameters().map(p => [p.name, p]));

    for (const transition of transitions) {
      if (transition.evaluate(parameters)) {
        const exitTime = transition.getExitTime();
        if (this.normalizedTime >= exitTime || !transition.shouldExit()) {
          this.crossFade(transition.destinationState, transition.getDuration());
          break;
        }
      }
    }
  }

  getCurrentPose(): AnimationPose | null {
    const state = this.getCurrentStateObject();
    if (state?.motion) {
      const pose = new AnimationPose();
      const sampled = state.motion.sample(this.normalizedTime * state.motion.duration);
      for (const [property, value] of sampled) {
        pose.setBoneTransform(property, value);
      }
      return pose;
    }
    return null;
  }

  clone(): Animator {
    const clone = new Animator(this.controller.clone());
    clone.currentState = this.currentState;
    clone.normalizedTime = this.normalizedTime;
    clone.playbackSpeed = this.playbackSpeed;
    clone.enabled = this.enabled;
    return clone;
  }
}
