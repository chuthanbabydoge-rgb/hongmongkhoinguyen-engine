import { SteeringBehavior } from "./SteeringBehavior.js";
import { Vector3 } from "./Agent.js";

export class Wander extends SteeringBehavior {
  wanderRadius: number;
  wanderDistance: number;
  wanderJitter: number;
  currentAngle: number;

  constructor(owner: any, wanderRadius: number = 2, wanderDistance: number = 5, wanderJitter: number = 0.5, weight: number = 1) {
    super(owner, weight);
    this.wanderRadius = wanderRadius;
    this.wanderDistance = wanderDistance;
    this.wanderJitter = wanderJitter;
    this.currentAngle = Math.random() * Math.PI * 2;
  }

  calculate(): Vector3 {
    this.currentAngle += (Math.random() - 0.5) * this.wanderJitter;

    const circleCenter = {
      x: Math.cos(this.currentAngle) * this.wanderRadius,
      y: 0,
      z: Math.sin(this.currentAngle) * this.wanderRadius
    };

    const displacement = {
      x: Math.cos(this.currentAngle) * this.wanderRadius,
      y: 0,
      z: Math.sin(this.currentAngle) * this.wanderRadius
    };

    const wanderForce = {
      x: circleCenter.x + displacement.x,
      y: circleCenter.y + displacement.y,
      z: circleCenter.z + displacement.z
    };

    const velocity = this.owner.getVelocity();
    const speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);

    let normalizedVelocity = { x: 0, y: 0, z: 1 };
    if (speed > 0) {
      normalizedVelocity = {
        x: velocity.x / speed,
        y: velocity.y / speed,
        z: velocity.z / speed
      };
    }

    const target = {
      x: normalizedVelocity.x * this.wanderDistance + wanderForce.x,
      y: normalizedVelocity.y * this.wanderDistance + wanderForce.y,
      z: normalizedVelocity.z * this.wanderDistance + wanderForce.z
    };

    const length = Math.sqrt(target.x * target.x + target.y * target.y + target.z * target.z);
    if (length > 0) {
      target.x = (target.x / length) * this.owner.speed;
      target.y = (target.y / length) * this.owner.speed;
      target.z = (target.z / length) * this.owner.speed;
    }

    return {
      x: target.x - velocity.x,
      y: target.y - velocity.y,
      z: target.z - velocity.z
    };
  }

  setWanderRadius(radius: number): void {
    this.wanderRadius = Math.max(0, radius);
  }

  getWanderRadius(): number {
    return this.wanderRadius;
  }

  setWanderDistance(distance: number): void {
    this.wanderDistance = Math.max(0, distance);
  }

  getWanderDistance(): number {
    return this.wanderDistance;
  }

  setWanderJitter(jitter: number): void {
    this.wanderJitter = Math.max(0, jitter);
  }

  getWanderJitter(): number {
    return this.wanderJitter;
  }
}
