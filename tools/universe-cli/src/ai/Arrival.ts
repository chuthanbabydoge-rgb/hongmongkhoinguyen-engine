import { SteeringBehavior } from "./SteeringBehavior.js";
import { Vector3 } from "./Agent.js";

export class Arrival extends SteeringBehavior {
  target: Vector3;
  slowingDistance: number;
  stopDistance: number;

  constructor(owner: any, target: Vector3, slowingDistance: number = 5, stopDistance: number = 0.5, weight: number = 1) {
    super(owner, weight);
    this.target = target;
    this.slowingDistance = slowingDistance;
    this.stopDistance = stopDistance;
  }

  calculate(): Vector3 {
    const position = this.owner.getPosition();
    const velocity = this.owner.getVelocity();

    const desired = {
      x: this.target.x - position.x,
      y: this.target.y - position.y,
      z: this.target.z - position.z
    };

    const distance = Math.sqrt(desired.x * desired.x + desired.y * desired.y + desired.z * desired.z);

    if (distance < this.stopDistance) {
      return {
        x: -velocity.x,
        y: -velocity.y,
        z: -velocity.z
      };
    }

    let speed = this.owner.speed;
    if (distance < this.slowingDistance) {
      speed = speed * (distance / this.slowingDistance);
    }

    if (distance > 0) {
      desired.x = (desired.x / distance) * speed;
      desired.y = (desired.y / distance) * speed;
      desired.z = (desired.z / distance) * speed;
    }

    return {
      x: desired.x - velocity.x,
      y: desired.y - velocity.y,
      z: desired.z - velocity.z
    };
  }

  setTarget(target: Vector3): void {
    this.target = target;
  }

  getTarget(): Vector3 {
    return { ...this.target };
  }

  setSlowingDistance(distance: number): void {
    this.slowingDistance = Math.max(0, distance);
  }

  getSlowingDistance(): number {
    return this.slowingDistance;
  }

  setStopDistance(distance: number): void {
    this.stopDistance = Math.max(0, distance);
  }

  getStopDistance(): number {
    return this.stopDistance;
  }
}
