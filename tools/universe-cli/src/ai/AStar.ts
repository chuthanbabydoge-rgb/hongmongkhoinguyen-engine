import { Pathfinder } from "./Pathfinder.js";
import { NavigationGraph, NavigationNode, NavigationEdge } from "./NavigationGraph.js";
import { Vector3 } from "./Agent.js";

export class AStar extends Pathfinder {
  heuristicWeight: number;

  constructor(graph: NavigationGraph, heuristicWeight: number = 1) {
    super(graph);
    this.heuristicWeight = heuristicWeight;
  }

  setHeuristicWeight(weight: number): void {
    this.heuristicWeight = Math.max(0, weight);
  }

  getHeuristicWeight(): number {
    return this.heuristicWeight;
  }

  protected findPathBetweenNodes(start: NavigationNode, end: NavigationNode): Vector3[] {
    const openSet: AStarNode[] = [];
    const closedSet = new Set<string>();
    const cameFrom = new Map<string, NavigationNode>();

    const startNode = new AStarNode(start, 0, this.heuristic(start, end));
    openSet.push(startNode);

    while (openSet.length > 0) {
      openSet.sort((a, b) => a.f - b.f);
      const current = openSet.shift()!;

      if (current.node === end) {
        return this.reconstructPath(cameFrom, current.node);
      }

      closedSet.add(current.node.id);

      for (const neighbor of this.graph.getNeighbors(current.node)) {
        if (closedSet.has(neighbor.id) || !neighbor.isEnabled()) {
          continue;
        }

        const edge = this.graph.getEdge(current.node, neighbor);
        const edgeCost = edge ? edge.getCost() : 1;
        const tentativeG = current.g + edgeCost;

        const existingNode = openSet.find(n => n.node === neighbor);
        if (!existingNode || tentativeG < existingNode.g) {
          cameFrom.set(neighbor.id, current.node);
          const h = this.heuristic(neighbor, end);
          const newNode = new AStarNode(neighbor, tentativeG, tentativeG + h);

          if (existingNode) {
            existingNode.g = tentativeG;
            existingNode.f = newNode.f;
          } else {
            openSet.push(newNode);
          }
        }
      }
    }

    return [];
  }

  private heuristic(node: NavigationNode, end: NavigationNode): number {
    const distance = this.calculateDistance(node.getPosition(), end.getPosition());
    return distance * this.heuristicWeight;
  }

  private reconstructPath(cameFrom: Map<string, NavigationNode>, current: NavigationNode): Vector3[] {
    const path: Vector3[] = [current.getPosition()];
    let currentId = current.id;

    while (cameFrom.has(currentId)) {
      const node = cameFrom.get(currentId)!;
      path.unshift(node.getPosition());
      currentId = node.id;
    }

    return path;
  }
}

class AStarNode {
  node: NavigationNode;
  g: number;
  f: number;

  constructor(node: NavigationNode, g: number, f: number) {
    this.node = node;
    this.g = g;
    this.f = f;
  }
}
