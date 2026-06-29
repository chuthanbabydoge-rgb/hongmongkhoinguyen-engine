import { Pathfinder } from "./Pathfinder.js";
import { NavigationGraph, NavigationNode, NavigationEdge } from "./NavigationGraph.js";
import { Vector3 } from "./Agent.js";

export class Dijkstra extends Pathfinder {
  protected findPathBetweenNodes(start: NavigationNode, end: NavigationNode): Vector3[] {
    const distances = new Map<string, number>();
    const previous = new Map<string, NavigationNode>();
    const unvisited = new Set<NavigationNode>();

    for (const node of this.graph.getNodes()) {
      if (node.isEnabled()) {
        distances.set(node.id, Infinity);
        unvisited.add(node);
      }
    }

    distances.set(start.id, 0);

    while (unvisited.size > 0) {
      let current: NavigationNode | null = null;
      let minDistance = Infinity;

      for (const node of unvisited) {
        const dist = distances.get(node.id) || Infinity;
        if (dist < minDistance) {
          minDistance = dist;
          current = node;
        }
      }

      if (!current || minDistance === Infinity) {
        break;
      }

      if (current === end) {
        break;
      }

      unvisited.delete(current);

      for (const neighbor of this.graph.getNeighbors(current)) {
        if (!unvisited.has(neighbor)) {
          continue;
        }

        const edge = this.graph.getEdge(current, neighbor);
        const edgeCost = edge ? edge.getCost() : 1;
        const alt = (distances.get(current.id) || 0) + edgeCost;

        if (alt < (distances.get(neighbor.id) || Infinity)) {
          distances.set(neighbor.id, alt);
          previous.set(neighbor.id, current);
        }
      }
    }

    return this.reconstructPath(previous, end);
  }

  private reconstructPath(previous: Map<string, NavigationNode>, end: NavigationNode): Vector3[] {
    const path: Vector3[] = [end.getPosition()];
    let current: NavigationNode | null = end;

    while (current && previous.has(current.id)) {
      current = previous.get(current.id)!;
      path.unshift(current.getPosition());
    }

    return path.length > 1 ? path : [];
  }
}
