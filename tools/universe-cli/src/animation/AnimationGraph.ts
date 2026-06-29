import { AnimationNode } from "./AnimationNode.js";
import { AnimationLayer } from "./AnimationLayer.js";

export class AnimationGraph {
  private nodes: Map<string, AnimationNode> = new Map();
  private layers: AnimationLayer[] = [];
  private root: AnimationNode | null = null;

  constructor() {
    this.layers = [];
  }

  addNode(node: AnimationNode): void {
    this.nodes.set(node.id, node);
  }

  removeNode(id: string): void {
    this.nodes.delete(id);
  }

  getNode(id: string): AnimationNode | undefined {
    return this.nodes.get(id);
  }

  getNodes(): AnimationNode[] {
    return Array.from(this.nodes.values());
  }

  setRoot(node: AnimationNode): void {
    this.root = node;
    this.addNode(node);
  }

  getRoot(): AnimationNode | null {
    return this.root;
  }

  addLayer(layer: AnimationLayer): void {
    this.layers.push(layer);
  }

  removeLayer(index: number): void {
    if (index >= 0 && index < this.layers.length) {
      this.layers.splice(index, 1);
    }
  }

  getLayers(): AnimationLayer[] {
    return [...this.layers];
  }

  getLayer(index: number): AnimationLayer | undefined {
    return this.layers[index];
  }

  evaluate(deltaTime: number): void {
    if (this.root) {
      this.root.evaluate(deltaTime);
    }
  }

  clone(): AnimationGraph {
    const clone = new AnimationGraph();
    for (const node of this.nodes.values()) {
      clone.addNode(node.clone());
    }
    clone.layers = this.layers.map(l => l.clone());
    clone.root = this.root ? (clone.getNode(this.root.id) ?? null) : null;
    return clone;
  }
}
