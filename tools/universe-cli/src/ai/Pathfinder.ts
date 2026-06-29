import { Vector3 } from "./Agent.js";
import { NavigationGraph, NavigationNode } from "./NavigationGraph.js";

export class Pathfinder {
  graph: NavigationGraph;
  enabled: boolean;

  constructor(graph: NavigationGraph) {
    this.graph = graph;
    this.enabled = true;
  }

  setGraph(graph: NavigationGraph): void {
    this.graph = graph;
  }

  getGraph(): NavigationGraph {
    return this.graph;
  }

  findPath(start: Vector3, end: Vector3): Vector3[] {
    if (!this.enabled) {
      return [];
    }

    const startNode = this.findNearestNode(start);
    const endNode = this.findNearestNode(end);

    if (!startNode || !endNode) {
      return [];
    }

    return this.findPathBetweenNodes(startNode, endNode);
  }

  protected findNearestNode(position: Vector3): NavigationNode | null {
    let nearestNode = null;
    let nearestDistance = Infinity;

    for (const node of this.graph.getNodes()) {
      if (!node.isEnabled()) {
        continue;
      }

      const distance = this.calculateDistance(position, node.getPosition());
      if (distance < nearestDistance) {
        nearestDistance = distance;
        nearestNode = node;
      }
    }

    return nearestNode;
  }

  protected findPathBetweenNodes(start: NavigationNode, end: NavigationNode): Vector3[] {
    return [];
  }

  protected calculateDistance(a: Vector3, b: Vector3): number {
    const dx = a.x - b.x;
    const dy = a.y - b.y;
    const dz = a.z - b.z;
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }
}
