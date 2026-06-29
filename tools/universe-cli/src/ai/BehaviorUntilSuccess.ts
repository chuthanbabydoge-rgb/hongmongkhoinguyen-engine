import { BehaviorDecorator } from "./BehaviorDecorator.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export class BehaviorUntilSuccess extends BehaviorDecorator {
  maxAttempts: number;
  currentAttempt: number;

  constructor(id: string, name: string, maxAttempts: number = -1) {
    super(id, name, NodeType.UntilSuccess);
    this.maxAttempts = maxAttempts;
    this.currentAttempt = 0;
  }

  setMaxAttempts(attempts: number): void {
    this.maxAttempts = attempts;
  }

  getMaxAttempts(): number {
    return this.maxAttempts;
  }

  reset(): void {
    super.reset();
    this.currentAttempt = 0;
  }

  protected decorate(agent: Agent, deltaTime: number): NodeStatus {
    if (!this.child) {
      return NodeStatus.Failure;
    }

    while (this.maxAttempts === -1 || this.currentAttempt < this.maxAttempts) {
      const status = this.child.tick(agent, deltaTime);
      this.currentAttempt++;

      if (status === NodeStatus.Success) {
        this.currentAttempt = 0;
        return NodeStatus.Success;
      }

      if (status === NodeStatus.Running) {
        return NodeStatus.Running;
      }
    }

    this.currentAttempt = 0;
    return NodeStatus.Failure;
  }

  protected createClone(): BehaviorNode {
    const clone = new BehaviorUntilSuccess(this.id, this.name, this.maxAttempts);
    clone.child = this.child ? this.child.clone() : null;
    if (clone.child) {
      clone.child.setParent(clone);
    }
    return clone;
  }
}
