import { BehaviorNode, NodeStatus, NodeType } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export abstract class BehaviorDecorator extends BehaviorNode {
  child: BehaviorNode | null;

  constructor(id: string, name: string, type: NodeType) {
    super(id, name, type);
    this.child = null;
  }

  setChild(child: BehaviorNode): void {
    this.child = child;
    child.setParent(this);
  }

  getChild(): BehaviorNode | null {
    return this.child;
  }

  tick(agent: Agent, deltaTime: number): NodeStatus {
    if (!this.enabled) {
      return NodeStatus.Failure;
    }

    if (!this.child) {
      return NodeStatus.Failure;
    }

    return this.decorate(agent, deltaTime);
  }

  protected abstract decorate(agent: Agent, deltaTime: number): NodeStatus;
}
