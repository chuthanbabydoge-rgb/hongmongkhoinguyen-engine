import { Agent } from "./Agent.js";
import { AI, AIType } from "./AI.js";
import { BehaviorTree } from "./BehaviorTree.js";
import { StateMachine } from "./StateMachine.js";
import { UtilityAI } from "./UtilityAI.js";
import { GOAPPlanner } from "./GOAPPlanner.js";
import { Blackboard } from "./Blackboard.js";
import { Brain } from "./Brain.js";

export class AIFactory {
  private static instance: AIFactory;

  private constructor() {}

  static getInstance(): AIFactory {
    if (!AIFactory.instance) {
      AIFactory.instance = new AIFactory();
    }
    return AIFactory.instance;
  }

  createAgent(id: string, name: string, type: AIType): Agent {
    const agent = new Agent(id, name);
    agent.type = type;
    agent.brain = new Brain(agent);
    agent.blackboard = new Blackboard();
    return agent;
  }

  createBehaviorTree(id: string, name: string): BehaviorTree {
    return new BehaviorTree(id, name);
  }

  createStateMachine(id: string, name: string): StateMachine {
    return new StateMachine(id, name);
  }

  createUtilityAI(): UtilityAI {
    return new UtilityAI();
  }

  createGOAPPlanner(maxDepth: number = 10): GOAPPlanner {
    return new GOAPPlanner(maxDepth);
  }

  createBlackboard(): Blackboard {
    return new Blackboard();
  }

  createBrain(agent: Agent): Brain {
    return new Brain(agent);
  }

  cloneAgent(agent: Agent): Agent {
    return agent.clone();
  }

  cloneBehaviorTree(tree: BehaviorTree): BehaviorTree {
    return tree.clone();
  }

  cloneStateMachine(machine: StateMachine): StateMachine {
    return machine.clone();
  }
}
