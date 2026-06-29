import { Agent, Vector3 } from "./Agent.js";

export abstract class SteeringBehavior {
  owner: Agent;
  enabled: boolean;
  weight: number;

  constructor(owner: Agent, weight: number = 1) {
    this.owner = owner;
    this.enabled = true;
    this.weight = weight;
  }

  abstract calculate(): Vector3;

  apply(): void {
    if (!this.enabled) {
      return;
    }

    const force = this.calculate();
    const weightedForce = {
      x: force.x * this.weight,
      y: force.y * this.weight,
      z: force.z * this.weight
    };

    this.applyForce(weightedForce);
  }

  protected applyForce(force: Vector3): void {
    const velocity = this.owner.getVelocity();
    const newVelocity = {
      x: velocity.x + force.x,
      y: velocity.y + force.y,
      z: velocity.z + force.z
    };

    this.owner.setVelocity(newVelocity.x, newVelocity.y, newVelocity.z);
  }

  setWeight(weight: number): void {
    this.weight = Math.max(0, weight);
  }

  getWeight(): number {
    return this.weight;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }
}
