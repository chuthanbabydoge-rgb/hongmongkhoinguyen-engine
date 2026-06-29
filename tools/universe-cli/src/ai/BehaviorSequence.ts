import { BehaviorComposite } from "./BehaviorComposite.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export class BehaviorSequence extends BehaviorComposite {
  constructor(id: string, name: string) {
    super(id, name, NodeType.Sequence);
  }

  protected execute(agent: Agent, deltaTime: number): NodeStatus {
    for (const child of this.children) {
      const status = child.tick(agent, deltaTime);
      if (status !== NodeStatus.Success) {
        return status;
      }
    }
    return NodeStatus.Success;
  }

  protected createClone(): BehaviorNode {
    return new BehaviorSequence(this.id, this.name);
  }
}
