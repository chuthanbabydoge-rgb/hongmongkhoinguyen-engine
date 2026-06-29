import { SteeringBehavior } from "./SteeringBehavior.js";
import { Vector3 } from "./Agent.js";

export class Seek extends SteeringBehavior {
  target: Vector3;

  constructor(owner: any, target: Vector3, weight: number = 1) {
    super(owner, weight);
    this.target = target;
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
}
