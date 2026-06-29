import { AI, AIType, AIState } from "./AI.js";
import { Brain } from "./Brain.js";
import { Blackboard } from "./Blackboard.js";

export interface Vector3 {
  x: number;
  y: number;
  z: number;
}

export class Agent extends AI {
  position: Vector3;
  velocity: Vector3;
  rotation: Vector3;
  speed: number;
  maxSpeed: number;
  acceleration: number;
  brain: Brain;
  blackboard: Blackboard;
  target: Agent | null;
  path: Vector3[];
  currentPathIndex: number;

  constructor(id: string, name: string) {
    super(id, name, AIType.BehaviorTree);
    this.position = { x: 0, y: 0, z: 0 };
    this.velocity = { x: 0, y: 0, z: 0 };
    this.rotation = { x: 0, y: 0, z: 0 };
    this.speed = 0;
    this.maxSpeed = 5;
    this.acceleration = 10;
    this.brain = new Brain(this);
    this.blackboard = new Blackboard();
    this.target = null;
    this.path = [];
    this.currentPathIndex = 0;
  }

  setPosition(x: number, y: number, z: number): void {
    this.position = { x, y, z };
  }

  getPosition(): Vector3 {
    return { ...this.position };
  }

  setVelocity(x: number, y: number, z: number): void {
    this.velocity = { x, y, z };
  }

  getVelocity(): Vector3 {
    return { ...this.velocity };
  }

  setRotation(x: number, y: number, z: number): void {
    this.rotation = { x, y, z };
  }

  getRotation(): Vector3 {
    return { ...this.rotation };
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0, Math.min(speed, this.maxSpeed));
  }

  getSpeed(): number {
    return this.speed;
  }

  setMaxSpeed(maxSpeed: number): void {
    this.maxSpeed = Math.max(0, maxSpeed);
  }

  getMaxSpeed(): number {
    return this.maxSpeed;
  }

  setAcceleration(acceleration: number): void {
    this.acceleration = Math.max(0, acceleration);
  }

  getAcceleration(): number {
    return this.acceleration;
  }

  setBrain(brain: Brain): void {
    this.brain = brain;
  }

  getBrain(): Brain {
    return this.brain;
  }

  setBlackboard(blackboard: Blackboard): void {
    this.blackboard = blackboard;
  }

  getBlackboard(): Blackboard {
    return this.blackboard;
  }

  setTarget(target: Agent | null): void {
    this.target = target;
  }

  getTarget(): Agent | null {
    return this.target;
  }

  setPath(path: Vector3[]): void {
    this.path = path;
    this.currentPathIndex = 0;
  }

  getPath(): Vector3[] {
    return [...this.path];
  }

  getCurrentPathIndex(): number {
    return this.currentPathIndex;
  }

  moveToNextPathPoint(): boolean {
    if (this.currentPathIndex >= this.path.length) {
      return false;
    }
    this.currentPathIndex++;
    return this.currentPathIndex < this.path.length;
  }

  protected onUpdate(deltaTime: number): void {
    if (this.state !== AIState.Active) {
      return;
    }

    this.brain.think(deltaTime);
    this.updateMovement(deltaTime);
  }

  private updateMovement(deltaTime: number): void {
    if (this.path.length === 0 || this.currentPathIndex >= this.path.length) {
      return;
    }

    const targetPoint = this.path[this.currentPathIndex];
    const dx = targetPoint.x - this.position.x;
    const dy = targetPoint.y - this.position.y;
    const dz = targetPoint.z - this.position.z;
    const distance = Math.sqrt(dx * dx + dy * dy + dz * dz);

    if (distance < 0.1) {
      this.currentPathIndex++;
      return;
    }

    const direction = {
      x: dx / distance,
      y: dy / distance,
      z: dz / distance
    };

    this.velocity = {
      x: direction.x * this.speed,
      y: direction.y * this.speed,
      z: direction.z * this.speed
    };

    this.position.x += this.velocity.x * deltaTime;
    this.position.y += this.velocity.y * deltaTime;
    this.position.z += this.velocity.z * deltaTime;
  }

  clone(): Agent {
    const clone = new Agent(this.id, this.name);
    clone.position = { ...this.position };
    clone.velocity = { ...this.velocity };
    clone.rotation = { ...this.rotation };
    clone.speed = this.speed;
    clone.maxSpeed = this.maxSpeed;
    clone.acceleration = this.acceleration;
    clone.brain = this.brain.clone();
    clone.blackboard = this.blackboard.clone();
    clone.target = this.target;
    clone.path = [...this.path];
    clone.currentPathIndex = this.currentPathIndex;
    return clone;
  }
}
