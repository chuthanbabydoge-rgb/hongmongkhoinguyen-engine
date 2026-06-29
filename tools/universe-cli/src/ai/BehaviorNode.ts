import { Agent } from "./Agent.js";
import { Blackboard } from "./Blackboard.js";

export enum NodeStatus {
  Success = "success",
  Failure = "failure",
  Running = "running"
}

export enum NodeType {
  Root = "root",
  Composite = "composite",
  Decorator = "decorator",
  Leaf = "leaf",
  Sequence = "sequence",
  Selector = "selector",
  Parallel = "parallel",
  Repeat = "repeat",
  UntilSuccess = "until_success",
  UntilFailure = "until_failure",
  Action = "action",
  Condition = "condition"
}

export abstract class BehaviorNode {
  id: string;
  name: string;
  type: NodeType;
  status: NodeStatus;
  enabled: boolean;
  parent: BehaviorNode | null;
  children: BehaviorNode[];

  constructor(id: string, name: string, type: NodeType) {
    this.id = id;
    this.name = name;
    this.type = type;
    this.status = NodeStatus.Failure;
    this.enabled = true;
    this.parent = null;
    this.children = [];
  }

  abstract tick(agent: Agent, deltaTime: number): NodeStatus;

  reset(): void {
    this.status = NodeStatus.Failure;
    this.children.forEach(child => child.reset());
  }

  addChild(child: BehaviorNode): void {
    child.parent = this;
    this.children.push(child);
  }

  removeChild(child: BehaviorNode): void {
    const index = this.children.indexOf(child);
    if (index > -1) {
      this.children.splice(index, 1);
      child.parent = null;
    }
  }

  getChildren(): BehaviorNode[] {
    return [...this.children];
  }

  getChild(index: number): BehaviorNode | null {
    return this.children[index] || null;
  }

  getChildCount(): number {
    return this.children.length;
  }

  setParent(parent: BehaviorNode): void {
    this.parent = parent;
  }

  getParent(): BehaviorNode | null {
    return this.parent;
  }

  setEnabled(enabled: boolean): void {
    this.enabled = enabled;
  }

  isEnabled(): boolean {
    return this.enabled;
  }

  getStatus(): NodeStatus {
    return this.status;
  }

  abort(): void {
    this.status = NodeStatus.Failure;
    this.children.forEach(child => child.abort());
  }

  clone(): BehaviorNode {
    const clone = this.createClone();
    clone.status = this.status;
    clone.enabled = this.enabled;
    clone.children = this.children.map(child => child.clone());
    clone.children.forEach(child => child.setParent(clone));
    return clone;
  }

  protected abstract createClone(): BehaviorNode;
}
