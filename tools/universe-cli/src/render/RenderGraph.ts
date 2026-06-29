export type NodeType = "Pass" | "Texture" | "Buffer" | "Target";

export type EdgeType = "Read" | "Write" | "Sample" | "Dependency";

export interface GraphNode {
  id: string;
  type: NodeType;
  data: unknown;
}

export interface GraphEdge {
  from: string;
  to: string;
  type: EdgeType;
}

export class RenderGraph {
  private nodes = new Map<string, GraphNode>();
  private edges: GraphEdge[] = [];
  private compiled = false;

  createNode(id: string, type: NodeType, data: unknown = null): GraphNode {
    const node: GraphNode = { id, type, data };
    this.nodes.set(id, node);
    this.compiled = false;
    return node;
  }

  connect(from: string, to: string, type: EdgeType): void {
    this.edges.push({ from, to, type });
    this.compiled = false;
  }

  disconnect(from: string, to: string): boolean {
    const index = this.edges.findIndex(e => e.from === from && e.to === to);
    if (index !== -1) {
      this.edges.splice(index, 1);
      this.compiled = false;
      return true;
    }
    return false;
  }

  compile(): boolean {
    this.compiled = true;
    return this.validate();
  }

  execute(): void {
    if (!this.compiled) {
      this.compile();
    }
    // Placeholder for graph execution
  }

  validate(): boolean {
    return !this.hasCycles();
  }

  hasCycles(): boolean {
    const visited = new Set<string>();
    const recursionStack = new Set<string>();

    const hasCycle = (nodeId: string): boolean => {
      visited.add(nodeId);
      recursionStack.add(nodeId);

      const outgoing = this.edges.filter(e => e.from === nodeId);
      for (const edge of outgoing) {
        if (!visited.has(edge.to)) {
          if (hasCycle(edge.to)) return true;
        } else if (recursionStack.has(edge.to)) {
          return true;
        }
      }

      recursionStack.delete(nodeId);
      return false;
    };

    for (const nodeId of this.nodes.keys()) {
      if (!visited.has(nodeId)) {
        if (hasCycle(nodeId)) return true;
      }
    }

    return false;
  }

  getNodes(): GraphNode[] {
    return Array.from(this.nodes.values());
  }

  getEdges(): GraphEdge[] {
    return [...this.edges];
  }

  clear(): void {
    this.nodes.clear();
    this.edges = [];
    this.compiled = false;
  }
}
