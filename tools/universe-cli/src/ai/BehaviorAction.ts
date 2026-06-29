import { BehaviorLeaf } from "./BehaviorLeaf.js";
import { NodeStatus, NodeType, BehaviorNode } from "./BehaviorNode.js";
import { Agent } from "./Agent.js";

export type ActionCallback = (agent: Agent, deltaTime: number) => NodeStatus;

export class BehaviorAction extends BehaviorLeaf {
  action: ActionCallback;

  constructor(id: string, name: string, action: ActionCallback) {
    super(id, name, NodeType.Action);
    this.action = action;
  }

  setAction(action: ActionCallback): void {
    this.action = action;
  }

  getAction(): ActionCallback {
    return this.action;
  }

  protected execute(agent: Agent, deltaTime: number): NodeStatus {
    return this.action(agent, deltaTime);
  }

  protected createClone(): BehaviorNode {
    return new BehaviorAction(this.id, this.name, this.action);
  }
}
