import { BehaviorComposite } from "./BehaviorComposite.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export enum ParallelPolicy {
  RequireAll = "require_all",
  RequireOne = "require_one",
  SucceedOnAll = "succeed_on_all",
  SucceedOnOne = "succeed_on_one"
}

export class BehaviorParallel extends BehaviorComposite {
  policy: ParallelPolicy;

  constructor(id: string, name: string, policy: ParallelPolicy = ParallelPolicy.RequireAll) {
    super(id, name, NodeType.Parallel);
    this.policy = policy;
  }

  setPolicy(policy: ParallelPolicy): void {
    this.policy = policy;
  }

  getPolicy(): ParallelPolicy {
    return this.policy;
  }

  protected execute(agent: Agent, deltaTime: number): NodeStatus {
    let successCount = 0;
    let failureCount = 0;
    let runningCount = 0;

    for (const child of this.children) {
      const status = child.tick(agent, deltaTime);
      if (status === NodeStatus.Success) {
        successCount++;
      } else if (status === NodeStatus.Failure) {
        failureCount++;
      } else {
        runningCount++;
      }
    }

    switch (this.policy) {
      case ParallelPolicy.RequireAll:
        if (failureCount > 0) return NodeStatus.Failure;
        if (runningCount > 0) return NodeStatus.Running;
        return NodeStatus.Success;
      case ParallelPolicy.RequireOne:
        if (successCount > 0) return NodeStatus.Success;
        if (runningCount > 0) return NodeStatus.Running;
        return NodeStatus.Failure;
      case ParallelPolicy.SucceedOnAll:
        if (runningCount > 0) return NodeStatus.Running;
        return failureCount === 0 ? NodeStatus.Success : NodeStatus.Failure;
      case ParallelPolicy.SucceedOnOne:
        if (successCount > 0) return NodeStatus.Success;
        if (runningCount > 0) return NodeStatus.Running;
        return NodeStatus.Failure;
      default:
        return NodeStatus.Failure;
    }
  }

  protected createClone(): BehaviorNode {
    const clone = new BehaviorParallel(this.id, this.name, this.policy);
    return clone;
  }
}
