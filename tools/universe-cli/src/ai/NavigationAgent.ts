import { Agent, Vector3 } from "./Agent.js";
import { NavigationMesh } from "./NavigationMesh.js";
import { NavigationGraph } from "./NavigationGraph.js";

export class NavigationAgent {
  id: string;
  owner: Agent;
  navigationMesh: NavigationMesh | null;
  navigationGraph: NavigationGraph | null;
  currentPath: Vector3[];
  currentPathIndex: number;
  speed: number;
  acceleration: number;
  stoppingDistance: number;
  enabled: boolean;

  constructor(id: string, owner: Agent) {
    this.id = id;
    this.owner = owner;
    this.navigationMesh = null;
    this.navigationGraph = null;
    this.currentPath = [];
    this.currentPathIndex = 0;
    this.speed = 5;
    this.acceleration = 10;
    this.stoppingDistance = 0.5;
    this.enabled = true;
  }

  setNavigationMesh(mesh: NavigationMesh): void {
    this.navigationMesh = mesh;
  }

  getNavigationMesh(): NavigationMesh | null {
    return this.navigationMesh;
  }

  setNavigationGraph(graph: NavigationGraph): void {
    this.navigationGraph = graph;
  }

  getNavigationGraph(): NavigationGraph | null {
    return this.navigationGraph;
  }

  setPath(path: Vector3[]): void {
    this.currentPath = path;
    this.currentPathIndex = 0;
  }

  getPath(): Vector3[] {
    return [...this.currentPath];
  }

  getCurrentPathIndex(): number {
    return this.currentPathIndex;
  }

  setSpeed(speed: number): void {
    this.speed = Math.max(0, speed);
  }

  getSpeed(): number {
    return this.speed;
  }

  setAcceleration(acceleration: number): void {
    this.acceleration = Math.max(0, acceleration);
  }

  getAcceleration(): number {
    return this.acceleration;
  }

  setStoppingDistance(distance: number): void {
    this.stoppingDistance = Math.max(0, distance);
  }

  getStoppingDistance(): number {
    return this.stoppingDistance;
  }

  calculatePath(target: Vector3): Vector3[] {
    if (!this.navigationGraph) {
      return [];
    }

    const startNode = this.findNearestNode(this.owner.getPosition());
    const endNode = this.findNearestNode(target);

    if (!startNode || !endNode) {
      return [];
    }

    return this.findPath(startNode, endNode);
  }

  private findNearestNode(position: Vector3): any | null {
    if (!this.navigationGraph) {
      return null;
    }

    let nearestNode = null;
    let nearestDistance = Infinity;

    for (const node of this.navigationGraph.getNodes()) {
      const distance = this.calculateDistance(position, node.getPosition());
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestNode = node;
      }
    }

    return nearestNode;
  }

  private findPath(startNode: any, endNode: any): Vector3[] {
    return [];
  }

  private calculateDistance(a: Vector3, b: Vector3): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  update(deltaTime: number): void {
    if (!this.enabled || this.currentPath.length === 0) {
      return;
    }

    if (this.currentPathIndex >= this.currentPath.length) {
      return;
    }

    const targetPoint = this.currentPath[this.currentPathIndex];
    const currentPosition = this.owner.getPosition();
    const distance = this.calculateDistance(currentPosition, targetPoint);

    if (distance < this.stoppingDistance) {
      this.currentPathIndex++;
      return;
    }

    const direction = {
      x: targetPoint.x - currentPosition.x,
      y: targetPoint.y - currentPosition.y,
      z: targetPoint.z - currentPosition.z
    };

    const length = Math.sqrt(direction.x * direction.x + direction.y * direction.y + direction.z * direction.z);
    const normalizedDirection = {
      x: direction.x / length,
      y: direction.y / length,
      z: direction.z / length
    };

    const velocity = {
      x: normalizedDirection.x * this.speed,
      y: normalizedDirection.y * this.speed,
      z: normalizedDirection.z * this.speed
    };

    this.owner.setPosition(
      currentPosition.x + velocity.x * deltaTime,
      currentPosition.y + velocity.y * deltaTime,
      currentPosition.z + velocity.z * deltaTime
    );
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NavigationAgent {
    const clone = new NavigationAgent(this.id, this.owner);
    clone.navigationMesh = this.navigationMesh ? this.navigationMesh.clone() : null;
    clone.navigationGraph = this.navigationGraph ? this.navigationGraph.clone() : null;
    clone.currentPath = [...this.currentPath];
    clone.currentPathIndex = this.currentPathIndex;
    clone.speed = this.speed;
    clone.acceleration = this.acceleration;
    clone.stoppingDistance = this.stoppingDistance;
    clone.enabled = this.enabled;
    return clone;
  }
}
