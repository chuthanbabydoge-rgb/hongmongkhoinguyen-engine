import { SteeringBehavior } from "./SteeringBehavior.js";
import { Agent, Vector3 } from "./Agent.js";

export class Pursuit extends SteeringBehavior {
  target: Agent;
  maxPredictionTime: number;

  constructor(owner: any, target: Agent, maxPredictionTime: number = 1, weight: number = 1) {
    super(owner, weight);
    this.target = target;
    this.maxPredictionTime = maxPredictionTime;
  }

  calculate(): Vector3 {
    const position = this.owner.getPosition();
    const velocity = this.owner.getVelocity();
    const targetPosition = this.target.getPosition();
    const targetVelocity = this.target.getVelocity();

    const direction = {
      x: targetPosition.x - position.x,
      y: targetPosition.y - position.y,
      z: targetPosition.z - position.z
    };

    const distance = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);

    const speed = Math.sqrt(velocity.x * velocity.x + velocity.y * velocity.y + velocity.z * velocity.z);
    const targetSpeed = Math.sqrt(targetVelocity.x * targetVelocity.x + targetVelocity.y * targetVelocity.y + targetVelocity.z * targetVelocity.z);

    let predictionTime = this.maxPredictionTime;
    if (speed > 0) {
      predictionTime = distance / speed;
    }

    const predictedTarget = {
      x: targetPosition.x + targetVelocity.x * predictionTime,
      y: targetPosition.y + targetVelocity.y * predictionTime,
      z: targetPosition.z + targetVelocity.z * predictionTime
    };

    const desired = {
      x: predictedTarget.x - position.x,
      y: predictedTarget.y - position.y,
      z: predictedTarget.z - position.z
    };

    const predictedDistance = Math.sqrt(desired.x * desired.x + desired.y * desired.y + desired.z * desired.z);
    if (predictedDistance > 0) {
      desired.x = (desired.x / predictedDistance) * this.owner.speed;
      desired.y = (desired.y / predictedDistance) * this.owner.speed;
      desired.z = (desired.z / predictedDistance) * this.owner.speed;
    }

    return {
      x: desired.x - velocity.x,
      y: desired.y - velocity.y,
      z: desired.z - velocity.z
    };
  }

  setTarget(target: Agent): void {
    this.target = target;
  }

  getTarget(): Agent {
    return this.target;
  }

  setMaxPredictionTime(time: number): void {
    this.maxPredictionTime = Math.max(0, time);
  }

  getMaxPredictionTime(): number {
    return this.maxPredictionTime;
  }
}
