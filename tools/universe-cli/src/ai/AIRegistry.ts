import { AI } from "./AI.js";
import { Agent } from "./Agent.js";
import { BehaviorTree } from "./BehaviorTree.js";
import { StateMachine } from "./StateMachine.js";
import { UtilityAI } from "./UtilityAI.js";
import { GOAPPlanner } from "./GOAPPlanner.js";

export class AIRegistry {
  private static instance: AIRegistry;
  ais: Map<string, AI>;
  agents: Map<string, Agent>;
  behaviorTrees: Map<string, BehaviorTree>;
  stateMachines: Map<string, StateMachine>;
  utilityAIs: Map<string, UtilityAI>;
  goapPlanners: Map<string, GOAPPlanner>;

  private constructor() {
    this.ais = new Map();
    this.agents = new Map();
    this.behaviorTrees = new Map();
    this.stateMachines = new Map();
    this.utilityAIs = new Map();
    this.goapPlanners = new Map();
  }

  static getInstance(): AIRegistry {
    if (!AIRegistry.instance) {
      AIRegistry.instance = new AIRegistry();
    }
    return AIRegistry.instance;
  }

  registerAI(ai: AI): void {
    this.ais.set(ai.id, ai);
  }

  unregisterAI(id: string): void {
    this.ais.delete(id);
  }

  getAI(id: string): AI | null {
    return this.ais.get(id) || null;
  }

  getAllAIs(): AI[] {
    return Array.from(this.ais.values());
  }

  registerAgent(agent: Agent): void {
    this.agents.set(agent.id, agent);
  }

  unregisterAgent(id: string): void {
    this.agents.delete(id);
  }

  getAgent(id: string): Agent | null {
    return this.agents.get(id) || null;
  }

  getAllAgents(): Agent[] {
    return Array.from(this.agents.values());
  }

  registerBehaviorTree(tree: BehaviorTree): void {
    this.behaviorTrees.set(tree.id, tree);
  }

  unregisterBehaviorTree(id: string): void {
    this.behaviorTrees.delete(id);
  }

  getBehaviorTree(id: string): BehaviorTree | null {
    return this.behaviorTrees.get(id) || null;
  }

  getAllBehaviorTrees(): BehaviorTree[] {
    return Array.from(this.behaviorTrees.values());
  }

  registerStateMachine(machine: StateMachine): void {
    this.stateMachines.set(machine.id, machine);
  }

  unregisterStateMachine(id: string): void {
    this.stateMachines.delete(id);
  }

  getStateMachine(id: string): StateMachine | null {
    return this.stateMachines.get(id) || null;
  }

  getAllStateMachines(): StateMachine[] {
    return Array.from(this.stateMachines.values());
  }

  registerUtilityAI(utilityAI: UtilityAI): void {
    this.utilityAIs.set(utilityAI.constructor.name, utilityAI);
  }

  unregisterUtilityAI(name: string): void {
    this.utilityAIs.delete(name);
  }

  getUtilityAI(name: string): UtilityAI | null {
    return this.utilityAIs.get(name) || null;
  }

  getAllUtilityAIs(): UtilityAI[] {
    return Array.from(this.utilityAIs.values());
  }

  registerGOAPPlanner(planner: GOAPPlanner): void {
    this.goapPlanners.set(planner.constructor.name, planner);
  }

  unregisterGOAPPlanner(name: string): void {
    this.goapPlanners.delete(name);
  }

  getGOAPPlanner(name: string): GOAPPlanner | null {
    return this.goapPlanners.get(name) || null;
  }

  getAllGOAPPlanners(): GOAPPlanner[] {
    return Array.from(this.goapPlanners.values());
  }

  clear(): void {
    this.ais.clear();
    this.agents.clear();
    this.behaviorTrees.clear();
    this.stateMachines.clear();
    this.utilityAIs.clear();
    this.goapPlanners.clear();
  }
}
