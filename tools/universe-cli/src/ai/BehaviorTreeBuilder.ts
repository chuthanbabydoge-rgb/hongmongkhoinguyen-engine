import { BehaviorTree } from "./BehaviorTree.js";
import { BehaviorNode, NodeType } from "./BehaviorNode.js";
import { BehaviorSequence } from "./BehaviorSequence.js";
import { BehaviorSelector } from "./BehaviorSelector.js";
import { BehaviorParallel, ParallelPolicy } from "./BehaviorParallel.js";
import { BehaviorRepeat } from "./BehaviorRepeat.js";
import { BehaviorUntilSuccess } from "./BehaviorUntilSuccess.js";
import { BehaviorUntilFailure } from "./BehaviorUntilFailure.js";
import { BehaviorAction, ActionCallback } from "./BehaviorAction.js";
import { BehaviorCondition, ConditionCallback } from "./BehaviorCondition.js";

export class BehaviorTreeBuilder {
  private tree: BehaviorTree;
  private currentNode: BehaviorNode | null;
  private nodeStack: BehaviorNode[];

  constructor(id: string, name: string) {
    this.tree = new BehaviorTree(id, name);
    this.currentNode = null;
    this.nodeStack = [];
  }

  static create(id: string, name: string): BehaviorTreeBuilder {
    return new BehaviorTreeBuilder(id, name);
  }

  sequence(id: string, name: string): BehaviorTreeBuilder {
    const node = new BehaviorSequence(id, name);
    this.addNode(node);
    return this;
  }

  selector(id: string, name: string): BehaviorTreeBuilder {
    const node = new BehaviorSelector(id, name);
    this.addNode(node);
    return this;
  }

  parallel(id: string, name: string, policy: ParallelPolicy = ParallelPolicy.RequireAll): BehaviorTreeBuilder {
    const node = new BehaviorParallel(id, name, policy);
    this.addNode(node);
    return this;
  }

  repeat(id: string, name: string, count: number = -1): BehaviorTreeBuilder {
    const node = new BehaviorRepeat(id, name, count);
    this.addNode(node);
    return this;
  }

  untilSuccess(id: string, name: string, maxAttempts: number = -1): BehaviorTreeBuilder {
    const node = new BehaviorUntilSuccess(id, name, maxAttempts);
    this.addNode(node);
    return this;
  }

  untilFailure(id: string, name: string, maxAttempts: number = -1): BehaviorTreeBuilder {
    const node = new BehaviorUntilFailure(id, name, maxAttempts);
    this.addNode(node);
    return this;
  }

  action(id: string, name: string, action: ActionCallback): BehaviorTreeBuilder {
    const node = new BehaviorAction(id, name, action);
    this.addNode(node);
    return this;
  }

  condition(id: string, name: string, condition: ConditionCallback): BehaviorTreeBuilder {
    const node = new BehaviorCondition(id, name, condition);
    this.addNode(node);
    return this;
  }

  end(): BehaviorTreeBuilder {
    if (this.nodeStack.length > 0) {
      this.currentNode = this.nodeStack.pop() || null;
    }
    return this;
  }

  private addNode(node: BehaviorNode): void {
    if (!this.currentNode) {
      this.tree.setRoot(node);
      this.currentNode = node;
      if (this.isComposite(node)) {
        this.nodeStack.push(node);
      }
    } else {
      this.currentNode.addChild(node);
      if (this.isComposite(node)) {
        this.nodeStack.push(this.currentNode);
        this.currentNode = node;
      }
    }
  }

  private isComposite(node: BehaviorNode): boolean {
    return node.type === NodeType.Sequence ||
           node.type === NodeType.Selector ||
           node.type === NodeType.Parallel ||
           node.type === NodeType.Repeat ||
           node.type === NodeType.UntilSuccess ||
           node.type === NodeType.UntilFailure;
  }

  build(): BehaviorTree {
    while (this.nodeStack.length > 0) {
      this.end();
    }
    return this.tree;
  }
}
