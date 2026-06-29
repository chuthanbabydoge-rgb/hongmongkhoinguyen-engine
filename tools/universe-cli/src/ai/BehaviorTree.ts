import { BehaviorNode, NodeStatus, NodeType } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export class BehaviorTree {
  id: string;
  name: string;
  root: BehaviorNode | null;
  enabled: boolean;
  tickCount: number;

  constructor(id: string, name: string) {
    this.id = id;
    this.name = name;
    this.root = null;
    this.enabled = true;
    this.tickCount = 0;
  }

  setRoot(node: BehaviorNode): void {
    this.root = node;
  }

  getRoot(): BehaviorNode | null {
    return this.root;
  }

  tick(agent: Agent, deltaTime: number): NodeStatus {
    if (!this.enabled || !this.root) {
      return NodeStatus.Failure;
    }

    this.tickCount++;
    return this.root.tick(agent, deltaTime);
  }

  reset(): void {
    if (this.root) {
      this.root.reset();
    }
    this.tickCount = 0;
  }

  abort(): void {
    if (this.root) {
      this.root.abort();
    }
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  getTickCount(): number {
    return this.tickCount;
  }

  clone(): BehaviorTree {
    const clone = new BehaviorTree(this.id, this.name);
    clone.root = this.root ? this.root.clone() : null;
    clone.enabled = this.enabled;
    clone.tickCount = this.tickCount;
    return clone;
  }
}
