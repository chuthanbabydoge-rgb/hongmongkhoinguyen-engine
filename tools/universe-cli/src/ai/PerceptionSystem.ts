import { Agent } from "./Agent.js";
import { VisionSensor } from "./VisionSensor.js";
import { HearingSensor } from "./HearingSensor.js";
import { MemorySensor } from "./MemorySensor.js";

export class PerceptionSystem {
  owner: Agent;
  visionSensor: VisionSensor | null;
  hearingSensor: HearingSensor | null;
  memorySensor: MemorySensor | null;
  enabled: boolean;

  constructor(owner: Agent) {
    this.owner = owner;
    this.visionSensor = null;
    this.hearingSensor = null;
    this.memorySensor = null;
    this.enabled = true;
  }

  setVisionSensor(sensor: VisionSensor): void {
    this.visionSensor = sensor;
  }

  getVisionSensor(): VisionSensor | null {
    return this.visionSensor;
  }

  setHearingSensor(sensor: HearingSensor): void {
    this.hearingSensor = sensor;
  }

  getHearingSensor(): HearingSensor | null {
    return this.hearingSensor;
  }

  setMemorySensor(sensor: MemorySensor): void {
    this.memorySensor = sensor;
  }

  getMemorySensor(): MemorySensor | null {
    return this.memorySensor;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    if (this.visionSensor) {
      this.visionSensor.update(deltaTime);
    }

    if (this.hearingSensor) {
      this.hearingSensor.update(deltaTime);
    }

    if (this.memorySensor) {
      this.memorySensor.update(deltaTime);
    }
  }

  getVisibleAgents(): Agent[] {
    return this.visionSensor ? this.visionSensor.getDetectedAgents() : [];
  }

  getAudibleAgents(): Agent[] {
    return this.hearingSensor ? this.hearingSensor.getDetectedAgents() : [];
  }

  getRememberedAgents(): Agent[] {
    return this.memorySensor ? this.memorySensor.getRememberedAgents() : [];
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): PerceptionSystem {
    const clone = new PerceptionSystem(this.owner);
    clone.visionSensor = this.visionSensor ? this.visionSensor.clone() : null;
    clone.hearingSensor = this.hearingSensor ? this.hearingSensor.clone() : null;
    clone.memorySensor = this.memorySensor ? this.memorySensor.clone() : null;
    clone.enabled = this.enabled;
    return clone;
  }
}
