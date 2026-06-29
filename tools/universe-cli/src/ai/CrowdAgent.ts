import { Agent, Vector3 } from "./Agent.js";

export class CrowdAgent {
  id: string;
  owner: Agent;
  maxSpeed: number;
  maxForce: number;
  radius: number;
  enabled: boolean;

  constructor(id: string, owner: Agent, maxSpeed: number = 5, maxForce: number = 10, radius: number = 1) {
    this.id = id;
    this.owner = owner;
    this.maxSpeed = maxSpeed;
    this.maxForce = maxForce;
    this.radius = radius;
    this.enabled = true;
  }

  getPosition(): Vector3 {
    return this.owner.getPosition();
  }

  getVelocity(): Vector3 {
    return this.owner.getVelocity();
  }

  applyCrowdForce(separation: any, cohesion: any, alignment: any): void {
    if (!this.enabled) {
      return;
    }

    const totalForce = {
      x: separation.x + cohesion.x + alignment.x,
      y: separation.y + cohesion.y + alignment.y,
      z: separation.z + cohesion.z + alignment.z
    };

    const length = Math.sqrt(totalForce.x * totalForce.x + totalForce.y * totalForce.y + totalForce.z * totalForce.z);
    if (length > this.maxForce) {
      totalForce.x = (totalForce.x / length) * this.maxForce;
      totalForce.y = (totalForce.y / length) * this.maxForce;
      totalForce.z = (totalForce.z / length) * this.maxForce;
    }

    this.applyForce(totalForce);
  }

  private applyForce(force: any): void {
    const velocity = this.owner.getVelocity();
    const newVelocity = {
      x: velocity.x + force.x,
      y: velocity.y + force.y,
      z: velocity.z + force.z
    };

    const speed = Math.sqrt(newVelocity.x * newVelocity.x + newVelocity.y * newVelocity.y + newVelocity.z * newVelocity.z);
    if (speed > this.maxSpeed) {
      newVelocity.x = (newVelocity.x / speed) * this.maxSpeed;
      newVelocity.y = (newVelocity.y / speed) * this.maxSpeed;
      newVelocity.z = (newVelocity.z / speed) * this.maxSpeed;
    }

    this.owner.setVelocity(newVelocity.x, newVelocity.y, newVelocity.z);
  }

  update(deltaTime: number): void {
    if (!this.enabled) {
      return;
    }

    const position = this.owner.getPosition();
    const velocity = this.owner.getVelocity();

    const newPosition = {
      x: position.x + velocity.x * deltaTime,
      y: position.y + velocity.y * deltaTime,
      z: position.z + velocity.z * deltaTime
    };

    this.owner.setPosition(newPosition.x, newPosition.y, newPosition.z);
  }

  setMaxSpeed(speed: number): void {
    this.maxSpeed = Math.max(0, speed);
  }

  getMaxSpeed(): number {
    return this.maxSpeed;
  }

  setMaxForce(force: number): void {
    this.maxForce = Math.max(0, force);
  }

  getMaxForce(): number {
    return this.maxForce;
  }

  setRadius(radius: number): void {
    this.radius = Math.max(0, radius);
  }

  getRadius(): number {
    return this.radius;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): CrowdAgent {
    const clone = new CrowdAgent(this.id, this.owner, this.maxSpeed, this.maxForce, this.radius);
    clone.enabled = this.enabled;
    return clone;
  }
}
