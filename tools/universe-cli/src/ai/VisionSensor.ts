import { Agent } from "./Agent.js";

export class VisionSensor {
  owner: Agent;
  range: number;
  fieldOfView: number;
  detectedAgents: Agent[];
  enabled: boolean;

  constructor(owner: Agent, range: number = 10, fieldOfView: number = 90) {
    this.owner = owner;
    this.range = range;
    this.fieldOfView = fieldOfView;
    this.detectedAgents = [];
    this.enabled = true;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    this.detectedAgents = [];
  }

  detect(agent: Agent): boolean {
    if (!this.enabled) {
      return false;
    }

    const position = this.owner.getPosition();
    const agentPosition = agent.getPosition();
    const ownerRotation = this.owner.getRotation();

    const dx = agentPosition.x - position.x;
    const dy = agentPosition.y - position.y;
    const dz = agentPosition.z - position.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (distance > this.range) {
      return false;
    }

    const direction = { x: dx, y: dy, z: dz };
    const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
    const normalizedDirection = {
      x: direction.x / length,
      y: direction.y / length,
      z: direction.z / length
    };

    const forward = {
      x: Math.sin(ownerRotation.y),
      y: 0,
      z: Math.cos(ownerRotation.y)
    };

    const dot = normalizedDirection.x * forward.x + normalizedDirection.y * forward.y + normalizedDirection.z * forward.z;
    const angle = Math.acos(Math.max(-1, Math.min(1, dot))) * (180 / Math.PI);

    if (angle > this.fieldOfView / 2) {
      return false;
    }

    this.detectedAgents.push(agent);
    return true;
  }

  getDetectedAgents(): Agent[] {
    return [...this.detectedAgents];
  }

  setRange(range: number): void {
    this.range = Math.max(0, range);
  }

  getRange(): number {
    return this.range;
  }

  setFieldOfView(fov: number): void {
    this.fieldOfView = Math.max(0, Math.min(360, fov));
  }

  getFieldOfView(): number {
    return this.fieldOfView;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): VisionSensor {
    const clone = new VisionSensor(this.owner, this.range, this.fieldOfView);
    clone.detectedAgents = [...this.detectedAgents];
    clone.enabled = this.enabled;
    return clone;
  }
}
