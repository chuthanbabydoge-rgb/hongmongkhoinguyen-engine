import { BehaviorDecorator } from "./BehaviorDecorator.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export class BehaviorRepeat extends BehaviorDecorator {
  repeatCount: number;
  currentCount: number;

  constructor(id: string, name: string, repeatCount: number = -1) {
    super(id, name, NodeType.Repeat);
    this.repeatCount = repeatCount;
    this.currentCount = 0;
  }

  setRepeatCount(count: number): void {
    this.repeatCount = count;
  }

  getRepeatCount(): number {
    return this.repeatCount;
  }

  reset(): void {
    super.reset();
    this.currentCount = 0;
  }

  protected decorate(agent: Agent, deltaTime: number): NodeStatus {
    if (!this.child) {
      return NodeStatus.Failure;
    }

    while (this.repeatCount === -1 || this.currentCount < this.repeatCount) {
      const status = this.child.tick(agent, deltaTime);
      this.currentCount++;

      if (status === NodeStatus.Running) {
        return NodeStatus.Running;
      }

      if (status === NodeStatus.Failure && this.repeatCount !== -1) {
        return NodeStatus.Failure;
      }
    }

    this.currentCount = 0;
    return NodeStatus.Success;
  }

  protected createClone(): BehaviorNode {
    const clone = new BehaviorRepeat(this.id, this.name, this.repeatCount);
    clone.child = this.child ? this.child.clone() : null;
    if (clone.child) {
      clone.child.setParent(clone);
    }
    return clone;
  }
}
