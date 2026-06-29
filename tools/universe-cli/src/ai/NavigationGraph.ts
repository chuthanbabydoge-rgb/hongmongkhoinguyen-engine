import { Vector3 } from "./Agent.js";

export class NavigationGraph {
  id: string;
  name: string;
  nodes: NavigationNode[];
  edges: NavigationEdge[];
  enabled: boolean;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.nodes = [];
    this.edges = [];
    this.enabled = true;
  }

  addNode(node: NavigationNode): void {
    this.nodes.push(node);
  }

  removeNode(node: NavigationNode): void {
    const index = this.nodes.indexOf(node);
    if (index > -1) {
      this.nodes.splice(index, 1);
      this.edges = this.edges.filter(e => e.fromNode !== node && e.toNode !== node);
    }
  }

  getNode(id: string): NavigationNode | null {
    return this.nodes.find(n => n.id === id) || null;
  }

  getNodes(): NavigationNode[] {
    return [...this.nodes];
  }

  addEdge(edge: NavigationEdge): void {
    this.edges.push(edge);
  }

  removeEdge(edge: NavigationEdge): void {
    const index = this.edges.indexOf(edge);
    if (index > -1) {
      this.edges.splice(index, 1);
    }
  }

  getEdges(): NavigationEdge[] {
    return [...this.edges];
  }

  getNeighbors(node: NavigationNode): NavigationNode[] {
    const neighbors: NavigationNode[] = [];
    for (const edge of this.edges) {
      if (edge.fromNode === node) {
        neighbors.push(edge.toNode);
      }
    }
    return neighbors;
  }

  getEdge(fromNode: NavigationNode, toNode: NavigationNode): NavigationEdge | null {
    return this.edges.find(e => e.fromNode === fromNode && e.toNode === toNode) || null;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NavigationGraph {
    const clone = new NavigationGraph(this.id, this.name);
    clone.nodes = this.nodes.map(n => n.clone());
    clone.edges = this.edges.map(e => e.clone());
    clone.enabled = this.enabled;
    return clone;
  }
}

export class NavigationNode {
  id: string;
  position: Vector3;
  enabled: boolean;

  constructor(id: string, position: Vector3) {
    this.id = id;
    this.position = position;
    this.enabled = true;
  }

  setPosition(position: Vector3): void {
    this.position = position;
  }

  getPosition(): Vector3 {
    return { ...this.position };
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NavigationNode {
    const clone = new NavigationNode(this.id, { ...this.position });
    clone.enabled = this.enabled;
    return clone;
  }
}

export class NavigationEdge {
  id: string;
  fromNode: NavigationNode;
  toNode: NavigationNode;
  cost: number;
  bidirectional: boolean;
  enabled: boolean;

  constructor(id: string, fromNode: NavigationNode, toNode: NavigationNode, cost: number = 1, bidirectional: boolean = true) {
    this.id = id;
    this.fromNode = fromNode;
    this.toNode = toNode;
    this.cost = cost;
    this.bidirectional = bidirectional;
    this.enabled = true;
  }

  setCost(cost: number): void {
    this.cost = Math.max(0, cost);
  }

  getCost(): number {
    return this.cost;
  }

  setBidirectional(bidirectional: boolean): void {
    this.bidirectional = bidirectional;
  }

  isBidirectional(): boolean {
    return this.bidirectional;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  clone(): NavigationEdge {
    const clone = new NavigationEdge(this.id, this.fromNode, this.toNode, this.cost, this.bidirectional);
    clone.enabled = this.enabled;
    return clone;
  }
}
