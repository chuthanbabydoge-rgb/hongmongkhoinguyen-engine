import { Agent } from "./Agent.js";

export class HearingSensor {
  owner: Agent;
  range: number;
  detectedAgents: Agent[];
  enabled: boolean;

  constructor(owner: Agent, range: number = 15) {
    this.owner = owner;
    this.range = range;
    this.detectedAgents = [];
    this.enabled = true;
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    this.detectedAgents = [];
  }

  detect(agent: Agent, volume: number = 1): boolean {
    if (!this.enabled) {
      return false;
    }

    const position = this.owner.getPosition();
    const agentPosition = agent.getPosition();

    const dx = agentPosition.x - position.x;
    const dy = agentPosition.y - position.y;
    const dz = agentPosition.z - position.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    const effectiveRange = this.range * volume;

    if (distance > effectiveRange) {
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

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): HearingSensor {
    const clone = new HearingSensor(this.owner, this.range);
    clone.detectedAgents = [...this.detectedAgents];
    clone.enabled = this.enabled;
    return clone;
  }
}
