import { SteeringBehavior } from "./SteeringBehavior.js";
import { Vector3 } from "./Agent.js";

export class Obstacle {
  position: Vector3;
  radius: number;

  constructor(position: Vector3, radius: number) {
    this.position = position;
    this.radius = radius;
  }
}

export class ObstacleAvoidance extends SteeringBehavior {
  obstacles: Obstacle[];
  avoidanceDistance: number;
  lateralForce: number;
  brakingWeight: number;

  constructor(owner: any, avoidanceDistance: number = 5, lateralForce: number = 10, brakingWeight: number = 2, weight: number = 1) {
    super(owner, weight);
    this.obstacles = [];
    this.avoidanceDistance = avoidanceDistance;
    this.lateralForce = lateralForce;
    this.brakingWeight = brakingWeight;
  }

  addObstacle(obstacle: Obstacle): void {
    this.obstacles.push(obstacle);
  }

  removeObstacle(obstacle: Obstacle): void {
    const index = this.obstacles.indexOf(obstacle);
    if (index > -1) {
      this.obstacles.splice(index, 1);
    }
  }

  getObstacles(): Obstacle[] {
    return [...this.obstacles];
  }

  calculate(): Vector3 {
    const position = this.owner.getPosition();
    const velocity = this.owner.getVelocity();

    let steeringForce = { x: 0, y: 0, z: 0 };
    let closestObstacle: Obstacle | null = null;
    let closestDistance = Infinity;

    for (const obstacle of this.obstacles) {
      const dx = obstacle.position.x - position.x;
      const dy = obstacle.position.y - position.y;
      const dz = obstacle.position.z - position.z;
      const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

      if (distance < this.avoidanceDistance + obstacle.radius && distance < closestDistance) {
        closestDistance = distance;
        closestObstacle = obstacle;
      }
    }

    if (!closestObstacle) {
      return steeringForce;
    }

    const direction = {
      x: closestObstacle.position.x - position.x,
      y: closestObstacle.position.y - position.y,
      z: closestObstacle.position.z - position.z
    };

    const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
    const normalized = {
      x: direction.x / length,
      y: direction.y / length,
      z: direction.z / length
    };

    const lateralDirection = {
      x: -normalized.z,
      y: 0,
      z: normalized.x
    };

    steeringForce.x = lateralDirection.x * this.lateralForce;
    steeringForce.y = lateralDirection.y * this.lateralForce;
    steeringForce.z = lateralDirection.z * this.lateralForce;

    const speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);
    if (speed > 0) {
      const braking = {
        x: -velocity.x / speed * this.brakingWeight,
        y: -velocity.y / speed * this.brakingWeight,
        z: -velocity.z / speed * this.brakingWeight
      };

      steeringForce.x += braking.x;
      steeringForce.y += braking.y;
      steeringForce.z += braking.z;
    }

    return steeringForce;
  }

  setAvoidanceDistance(distance: number): void {
    this.avoidanceDistance = Math.max(0, distance);
  }

  getAvoidanceDistance(): number {
    return this.avoidanceDistance;
  }

  setLateralForce(force: number): void {
    this.lateralForce = Math.max(0, force);
  }

  getLateralForce(): number {
    return this.lateralForce;
  }

  setBrakingWeight(weight: number): void {
    this.brakingWeight = Math.max(0, weight);
  }

  getBrakingWeight(): number {
    return this.brakingWeight;
  }
}
