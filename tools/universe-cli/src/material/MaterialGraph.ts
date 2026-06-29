export interface MaterialGraphNode {
  id: string;
  type: "input" | "output" | "operation" | "constant";
  name: string;
  value?: unknown;
  inputs: string[];
  outputs: string[];
}

export interface MaterialGraphEdge {
  from: string;
  to: string;
  fromOutput: string;
  toInput: string;
}

export class MaterialGraph {
  private nodes = new Map<string, MaterialGraphNode>();
  private edges: MaterialGraphEdge[] = [];

  addNode(node: MaterialGraphNode): void {
    this.nodes.set(node.id, node);
  }

  removeNode(nodeId: string): void {
    this.nodes.delete(nodeId);
    this.edges = this.edges.filter(
      (edge) => edge.from !== nodeId && edge.to !== nodeId
    );
  }

  getNode(nodeId: string): MaterialGraphNode | undefined {
    return this.nodes.get(nodeId);
  }

  addEdge(edge: MaterialGraphEdge): void {
    this.edges.push(edge);
  }

  removeEdge(from: string, to: string): void {
    this.edges = this.edges.filter(
      (edge) => !(edge.from === from && edge.to === to)
    );
  }

  getNodes(): MaterialGraphNode[] {
    return Array.from(this.nodes.values());
  }

  getEdges(): MaterialGraphEdge[] {
    return this.edges;
  }

  clear(): void {
    this.nodes.clear();
    this.edges = [];
  }

  validate(): boolean {
    for (const edge of this.edges) {
      const fromNode = this.nodes.get(edge.from);
      const toNode = this.nodes.get(edge.to);
      if (!fromNode || !toNode) {
        return false;
      }
    }
    return true;
  }
}
