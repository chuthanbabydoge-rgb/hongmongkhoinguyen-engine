import { BehaviorLeaf } from "./BehaviorLeaf.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export type ConditionCallback = (agent: Agent) => boolean;

export class BehaviorCondition extends BehaviorLeaf {
  condition: ConditionCallback;

  constructor(id: string, name: string, condition: ConditionCallback) {
    super(id, name, NodeType.Condition);
    this.condition = condition;
  }

  setCondition(condition: ConditionCallback): void {
    this.condition = condition;
  }

  getCondition(): ConditionCallback {
    return this.condition;
  }

  protected execute(agent: Agent, deltaTime: number): NodeStatus {
    return this.condition(agent) ? NodeStatus.Success : NodeStatus.Failure;
  }

  protected createClone(): BehaviorNode {
    return new BehaviorCondition(this.id, this.name, this.condition);
  }
}
