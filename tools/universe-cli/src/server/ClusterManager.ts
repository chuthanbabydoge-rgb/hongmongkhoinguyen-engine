import { Server } from "./Server.js";
import { ServerNode } from "./ServerNode.js";

export class ClusterManager {
  private nodes: ServerNode[] = [];
  private enabled: boolean;

  constructor(enabled: boolean = false) {
    this.enabled = enabled;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  addNode(node: ServerNode): void {
    this.nodes.push(node);
  }

  removeNode(nodeId: string): void {
    this.nodes = this.nodes.filter((n) => n.id !== nodeId);
  }

  getNode(nodeId: string): ServerNode | undefined {
    return this.nodes.find((n) => n.id === nodeId);
  }

  getAllNodes(): ServerNode[] {
    return this.nodes;
  }

  getNodesByRegion(region: string): ServerNode[] {
    return this.nodes.filter((n) => n.region === region);
  }

  getNodeCount(): number {
    return this.nodes.length;
  }

  clear(): void {
    this.nodes = [];
  }

  getLeastLoadedNode(): ServerNode | undefined {
    if (this.nodes.length === 0) {
      return undefined;
    }
    return this.nodes.reduce((min, node) => 
      node.load < min.load ? node : min
    );
  }

  clone(): ClusterManager {
    const manager = new ClusterManager(this.enabled);
    this.nodes.forEach((node) => {
      manager.addNode(node.clone());
    });
    return manager;
  }
}
