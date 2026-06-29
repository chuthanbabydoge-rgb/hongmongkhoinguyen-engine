import { AIManager } from "./AIManager.js";
import { AIRegistry } from "./AIRegistry.js";
import { AIFactory } from "./AIFactory.js";
import { AIScheduler } from "./AIScheduler.js";
import { AISettings } from "./AISettings.js";
import { AIStatistics } from "./AIStatistics.js";
import { AIProfiler } from "./AIProfiler.js";
import { AIContext } from "./AIContext.js";
import { AIValidator } from "./AIValidator.js";
import { AILogger } from "./AILogger.js";
import { Agent } from "./Agent.js";
import { BehaviorTree } from "./BehaviorTree.js";
import { BehaviorTreeBuilder } from "./BehaviorTreeBuilder.js";
import { StateMachine } from "./StateMachine.js";
import { State } from "./State.js";
import { Transition } from "./Transition.js";
import { UtilityAI } from "./UtilityAI.js";
import { UtilityAction } from "./UtilityAction.js";
import { UtilityConsideration } from "./UtilityConsideration.js";
import { UtilityCurve } from "./UtilityCurve.js";
import { GOAPPlanner } from "./GOAPPlanner.js";
import { GOAPAction } from "./GOAPAction.js";
import { GOAPGoal } from "./GOAPGoal.js";
import { GOAPWorldState } from "./GOAPWorldState.js";
import { NavigationMesh } from "./NavigationMesh.js";
import { NavigationGraph } from "./NavigationGraph.js";
import { NavigationAgent } from "./NavigationAgent.js";
import { Pathfinder } from "./Pathfinder.js";
import { AStar } from "./AStar.js";
import { Dijkstra } from "./Dijkstra.js";
import { CrowdManager } from "./CrowdManager.js";
import { CrowdAgent } from "./CrowdAgent.js";
import { SteeringBehavior } from "./SteeringBehavior.js";
import { Seek } from "./Seek.js";
import { Flee } from "./Flee.js";
import { Arrival } from "./Arrival.js";
import { Wander } from "./Wander.js";
import { Pursuit } from "./Pursuit.js";
import { Evade } from "./Evade.js";
import { ObstacleAvoidance } from "./ObstacleAvoidance.js";
import { PerceptionSystem } from "./PerceptionSystem.js";
import { VisionSensor } from "./VisionSensor.js";
import { HearingSensor } from "./HearingSensor.js";
import { MemorySensor } from "./MemorySensor.js";
import { Blackboard } from "./Blackboard.js";
import { Brain } from "./Brain.js";
import { AI, AIType, AIState, AIPriority } from "./AI.js";

export class AISDK {
  private static instance: AISDK;
  manager: AIManager;
  settings: AISettings;
  statistics: AIStatistics;
  profiler: AIProfiler;
  validator: AIValidator;
  logger: AILogger;

  private constructor() {
    this.manager = AIManager.getInstance();
    this.settings = new AISettings();
    this.statistics = new AIStatistics();
    this.profiler = new AIProfiler();
    this.validator = new AIValidator();
    this.logger = new AILogger();
  }

  static getInstance(): AISDK {
    if (!AISDK.instance) {
      AISDK.instance = new AISDK();
    }
    return AISDK.instance;
  }

  initialize(): void {
    this.logger.info("AISDK initialized");
  }

  shutdown(): void {
    this.manager.stop();
    this.manager.clear();
    this.logger.info("AISDK shutdown");
  }

  update(deltaTime: number): void {
    this.manager.update(deltaTime);
  }

  getManager(): AIManager {
    return this.manager;
  }

  getSettings(): AISettings {
    return this.settings;
  }

  getStatistics(): AIStatistics {
    return this.statistics;
  }

  getProfiler(): AIProfiler {
    return this.profiler;
  }

  getValidator(): AIValidator {
    return this.validator;
  }

  getLogger(): AILogger {
    return this.logger;
  }

  createAgent(id: string, name: string, type: AIType): Agent {
    return this.manager.getFactory().createAgent(id, name, type);
  }

  createBehaviorTree(id: string, name: string): BehaviorTree {
    return this.manager.getFactory().createBehaviorTree(id, name);
  }

  createBehaviorTreeBuilder(): BehaviorTreeBuilder {
    return new BehaviorTreeBuilder("builder", "BehaviorTreeBuilder");
  }

  createStateMachine(id: string, name: string): StateMachine {
    return this.manager.getFactory().createStateMachine(id, name);
  }

  createState(id: string, name: string): State {
    return new State(id, name);
  }

  createTransition(id: string, name: string, fromState: string, toState: string, condition: (agent: Agent) => boolean): Transition {
    return new Transition(id, name, fromState, toState, condition);
  }

  createUtilityAI(): UtilityAI {
    return this.manager.getFactory().createUtilityAI();
  }

  createUtilityAction(id: string, name: string, callback: (agent: Agent) => void): UtilityAction {
    return new UtilityAction(id, name, callback);
  }

  createUtilityConsideration(id: string, name: string, callback: (agent: Agent) => number, curve: UtilityCurve): UtilityConsideration {
    return new UtilityConsideration(id, name, callback, curve);
  }

  createUtilityCurve(type: any, slope: number = 1, exponent: number = 2, offset: number = 0, min: number = 0, max: number = 1): UtilityCurve {
    return new UtilityCurve(type, slope, exponent, offset, min, max);
  }

  createGOAPPlanner(maxDepth: number = 10): GOAPPlanner {
    return this.manager.getFactory().createGOAPPlanner(maxDepth);
  }

  createGOAPAction(id: string, name: string, cost: number = 1, callback: () => void): GOAPAction {
    return new GOAPAction(id, name, cost, callback);
  }

  createGOAPGoal(id: string, name: string, priority: number = 1): GOAPGoal {
    return new GOAPGoal(id, name, priority);
  }

  createGOAPWorldState(): GOAPWorldState {
    return new GOAPWorldState();
  }

  createNavigationMesh(id: string, name: string): NavigationMesh {
    return new NavigationMesh(id, name);
  }

  createNavigationGraph(id: string, name: string): NavigationGraph {
    return new NavigationGraph(id, name);
  }

  createNavigationAgent(id: string, owner: Agent): NavigationAgent {
    return new NavigationAgent(id, owner);
  }

  createPathfinder(graph: any): Pathfinder {
    return new Pathfinder(graph);
  }

  createAStar(graph: any, heuristicWeight: number = 1): AStar {
    return new AStar(graph, heuristicWeight);
  }

  createDijkstra(graph: any): Dijkstra {
    return new Dijkstra(graph);
  }

  createCrowdManager(id: string, name: string, maxAgents: number = 100): CrowdManager {
    return new CrowdManager(id, name, maxAgents);
  }

  createCrowdAgent(id: string, owner: Agent, maxSpeed: number = 5, maxForce: number = 10, radius: number = 1): CrowdAgent {
    return new CrowdAgent(id, owner, maxSpeed, maxForce, radius);
  }

  createSeek(owner: any, target: any, weight: number = 1): Seek {
    return new Seek(owner, target, weight);
  }

  createFlee(owner: any, target: any, panicDistance: number = 10, weight: number = 1): Flee {
    return new Flee(owner, target, panicDistance, weight);
  }

  createArrival(owner: any, target: any, slowingDistance: number = 5, stopDistance: number = 0.5, weight: number = 1): Arrival {
    return new Arrival(owner, target, slowingDistance, stopDistance, weight);
  }

  createWander(owner: any, wanderRadius: number = 2, wanderDistance: number = 5, wanderJitter: number = 0.5, weight: number = 1): Wander {
    return new Wander(owner, wanderRadius, wanderDistance, wanderJitter, weight);
  }

  createPursuit(owner: any, target: Agent, maxPredictionTime: number = 1, weight: number = 1): Pursuit {
    return new Pursuit(owner, target, maxPredictionTime, weight);
  }

  createEvade(owner: any, target: Agent, maxPredictionTime: number = 1, panicDistance: number = 10, weight: number = 1): Evade {
    return new Evade(owner, target, maxPredictionTime, panicDistance, weight);
  }

  createObstacleAvoidance(owner: any, avoidanceDistance: number = 5, lateralForce: number = 10, brakingWeight: number = 2, weight: number = 1): ObstacleAvoidance {
    return new ObstacleAvoidance(owner, avoidanceDistance, lateralForce, brakingWeight, weight);
  }

  createPerceptionSystem(owner: Agent): PerceptionSystem {
    return new PerceptionSystem(owner);
  }

  createVisionSensor(owner: Agent, range: number = 10, fieldOfView: number = 90): VisionSensor {
    return new VisionSensor(owner, range, fieldOfView);
  }

  createHearingSensor(owner: Agent, range: number = 15): HearingSensor {
    return new HearingSensor(owner, range);
  }

  createMemorySensor(owner: Agent, memoryDuration: number = 30): MemorySensor {
    return new MemorySensor(owner, memoryDuration);
  }

  createBlackboard(): Blackboard {
    return this.manager.getFactory().createBlackboard();
  }

  createBrain(agent: Agent): Brain {
    return this.manager.getFactory().createBrain(agent);
  }

  createAIContext(agent: Agent, deltaTime: number = 0): AIContext {
    return new AIContext(agent, deltaTime);
  }
}
