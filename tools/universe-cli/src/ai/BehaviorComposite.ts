import { BehaviorNode, NodeStatus, NodeType } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export abstract class BehaviorComposite extends BehaviorNode {
  constructor(id: string, name: string, type: NodeType) {
    super(id, name, type);
  }

  tick(agent: Agent, deltaTime: number): NodeStatus {
    if (!this.enabled) {
      return NodeStatus.Failure;
    }
    return this.execute(agent, deltaTime);
  }

  protected abstract execute(agent: Agent, deltaTime: number): NodeStatus;
}
