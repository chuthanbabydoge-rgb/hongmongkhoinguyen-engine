import { SteeringBehavior } from "./SteeringBehavior.js";
import { Vector3 } from "./Agent.js";

export class Flee extends SteeringBehavior {
  target: Vector3;
  panicDistance: number;

  constructor(owner: any, target: Vector3, panicDistance: number = 10, weight: number = 1) {
    super(owner, weight);
    this.target = target;
    this.panicDistance = panicDistance;
  }

  calculate(): Vector3 {
    const position = this.owner.getPosition();
    const velocity = this.owner.getVelocity();

    const dx = position.x - this.target.x;
    const dy = position.y - this.target.y;
    const dz = position.z - this.target.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (distance > this.panicDistance) {
      return { x: 0, y: 0, z: 0 };
    }

    const desired = {
      x: dx,
      y: dy,
      z: dz
    };

    if (distance > 0) {
      desired.x = (desired.x / distance) * this.owner.speed;
      desired.y = (desired.y / distance) * this.owner.speed;
      desired.z = (desired.z / distance) * this.owner.speed;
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

  setPanicDistance(distance: number): void {
    this.panicDistance = Math.max(0, distance);
  }

  getPanicDistance(): number {
    return this.panicDistance;
  }
}
