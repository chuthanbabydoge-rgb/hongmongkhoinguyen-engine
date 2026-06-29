import { BehaviorComposite } from "./BehaviorComposite.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export class BehaviorSelector extends BehaviorComposite {
  constructor(id: string, name: string) {
    super(id, name, NodeType.Selector);
  }

  protected execute(agent: Agent, deltaTime: number): NodeStatus {
    for (const child of this.children) {
      const status = child.tick(agent, deltaTime);
      if (status !== NodeStatus.Failure) {
        return status;
      }
    }
    return NodeStatus.Failure;
  }

  protected createClone(): BehaviorNode {
    return new BehaviorSelector(this.id, this.name);
  }
}
