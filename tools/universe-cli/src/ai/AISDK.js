"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AISDK = void 0;
var AIManager_js_1 = require("./AIManager.js");
var AISettings_js_1 = require("./AISettings.js");
var AIStatistics_js_1 = require("./AIStatistics.js");
var AIProfiler_js_1 = require("./AIProfiler.js");
var AIContext_js_1 = require("./AIContext.js");
var AIValidator_js_1 = require("./AIValidator.js");
var AILogger_js_1 = require("./AILogger.js");
var BehaviorTreeBuilder_js_1 = require("./BehaviorTreeBuilder.js");
var State_js_1 = require("./State.js");
var Transition_js_1 = require("./Transition.js");
var UtilityAction_js_1 = require("./UtilityAction.js");
var UtilityConsideration_js_1 = require("./UtilityConsideration.js");
var UtilityCurve_js_1 = require("./UtilityCurve.js");
var GOAPAction_js_1 = require("./GOAPAction.js");
var GOAPGoal_js_1 = require("./GOAPGoal.js");
var GOAPWorldState_js_1 = require("./GOAPWorldState.js");
var NavigationMesh_js_1 = require("./NavigationMesh.js");
var NavigationGraph_js_1 = require("./NavigationGraph.js");
var NavigationAgent_js_1 = require("./NavigationAgent.js");
var Pathfinder_js_1 = require("./Pathfinder.js");
var AStar_js_1 = require("./AStar.js");
var Dijkstra_js_1 = require("./Dijkstra.js");
var CrowdManager_js_1 = require("./CrowdManager.js");
var CrowdAgent_js_1 = require("./CrowdAgent.js");
var Seek_js_1 = require("./Seek.js");
var Flee_js_1 = require("./Flee.js");
var Arrival_js_1 = require("./Arrival.js");
var Wander_js_1 = require("./Wander.js");
var Pursuit_js_1 = require("./Pursuit.js");
var Evade_js_1 = require("./Evade.js");
var ObstacleAvoidance_js_1 = require("./ObstacleAvoidance.js");
var PerceptionSystem_js_1 = require("./PerceptionSystem.js");
var VisionSensor_js_1 = require("./VisionSensor.js");
var HearingSensor_js_1 = require("./HearingSensor.js");
var MemorySensor_js_1 = require("./MemorySensor.js");
var AISDK = /** @class */ (function () {
    function AISDK() {
        this.manager = AIManager_js_1.AIManager.getInstance();
        this.settings = new AISettings_js_1.AISettings();
        this.statistics = new AIStatistics_js_1.AIStatistics();
        this.profiler = new AIProfiler_js_1.AIProfiler();
        this.validator = new AIValidator_js_1.AIValidator();
        this.logger = new AILogger_js_1.AILogger();
    }
    AISDK.getInstance = function () {
        if (!AISDK.instance) {
            AISDK.instance = new AISDK();
        }
        return AISDK.instance;
    };
    AISDK.prototype.initialize = function () {
        this.logger.info("AISDK initialized");
    };
    AISDK.prototype.shutdown = function () {
        this.manager.stop();
        this.manager.clear();
        this.logger.info("AISDK shutdown");
    };
    AISDK.prototype.update = function (deltaTime) {
        this.manager.update(deltaTime);
    };
    AISDK.prototype.getManager = function () {
        return this.manager;
    };
    AISDK.prototype.getSettings = function () {
        return this.settings;
    };
    AISDK.prototype.getStatistics = function () {
        return this.statistics;
    };
    AISDK.prototype.getProfiler = function () {
        return this.profiler;
    };
    AISDK.prototype.getValidator = function () {
        return this.validator;
    };
    AISDK.prototype.getLogger = function () {
        return this.logger;
    };
    AISDK.prototype.createAgent = function (id, name, type) {
        return this.manager.getFactory().createAgent(id, name, type);
    };
    AISDK.prototype.createBehaviorTree = function (id, name) {
        return this.manager.getFactory().createBehaviorTree(id, name);
    };
    AISDK.prototype.createBehaviorTreeBuilder = function () {
        return new BehaviorTreeBuilder_js_1.BehaviorTreeBuilder("builder", "BehaviorTreeBuilder");
    };
    AISDK.prototype.createStateMachine = function (id, name) {
        return this.manager.getFactory().createStateMachine(id, name);
    };
    AISDK.prototype.createState = function (id, name) {
        return new State_js_1.State(id, name);
    };
    AISDK.prototype.createTransition = function (id, name, fromState, toState, condition) {
        return new Transition_js_1.Transition(id, name, fromState, toState, condition);
    };
    AISDK.prototype.createUtilityAI = function () {
        return this.manager.getFactory().createUtilityAI();
    };
    AISDK.prototype.createUtilityAction = function (id, name, callback) {
        return new UtilityAction_js_1.UtilityAction(id, name, callback);
    };
    AISDK.prototype.createUtilityConsideration = function (id, name, callback, curve) {
        return new UtilityConsideration_js_1.UtilityConsideration(id, name, callback, curve);
    };
    AISDK.prototype.createUtilityCurve = function (type, slope, exponent, offset, min, max) {
        if (slope === void 0) { slope = 1; }
        if (exponent === void 0) { exponent = 2; }
        if (offset === void 0) { offset = 0; }
        if (min === void 0) { min = 0; }
        if (max === void 0) { max = 1; }
        return new UtilityCurve_js_1.UtilityCurve(type, slope, exponent, offset, min, max);
    };
    AISDK.prototype.createGOAPPlanner = function (maxDepth) {
        if (maxDepth === void 0) { maxDepth = 10; }
        return this.manager.getFactory().createGOAPPlanner(maxDepth);
    };
    AISDK.prototype.createGOAPAction = function (id, name, cost, callback) {
        if (cost === void 0) { cost = 1; }
        return new GOAPAction_js_1.GOAPAction(id, name, cost, callback);
    };
    AISDK.prototype.createGOAPGoal = function (id, name, priority) {
        if (priority === void 0) { priority = 1; }
        return new GOAPGoal_js_1.GOAPGoal(id, name, priority);
    };
    AISDK.prototype.createGOAPWorldState = function () {
        return new GOAPWorldState_js_1.GOAPWorldState();
    };
    AISDK.prototype.createNavigationMesh = function (id, name) {
        return new NavigationMesh_js_1.NavigationMesh(id, name);
    };
    AISDK.prototype.createNavigationGraph = function (id, name) {
        return new NavigationGraph_js_1.NavigationGraph(id, name);
    };
    AISDK.prototype.createNavigationAgent = function (id, owner) {
        return new NavigationAgent_js_1.NavigationAgent(id, owner);
    };
    AISDK.prototype.createPathfinder = function (graph) {
        return new Pathfinder_js_1.Pathfinder(graph);
    };
    AISDK.prototype.createAStar = function (graph, heuristicWeight) {
        if (heuristicWeight === void 0) { heuristicWeight = 1; }
        return new AStar_js_1.AStar(graph, heuristicWeight);
    };
    AISDK.prototype.createDijkstra = function (graph) {
        return new Dijkstra_js_1.Dijkstra(graph);
    };
    AISDK.prototype.createCrowdManager = function (id, name, maxAgents) {
        if (maxAgents === void 0) { maxAgents = 100; }
        return new CrowdManager_js_1.CrowdManager(id, name, maxAgents);
    };
    AISDK.prototype.createCrowdAgent = function (id, owner, maxSpeed, maxForce, radius) {
        if (maxSpeed === void 0) { maxSpeed = 5; }
        if (maxForce === void 0) { maxForce = 10; }
        if (radius === void 0) { radius = 1; }
        return new CrowdAgent_js_1.CrowdAgent(id, owner, maxSpeed, maxForce, radius);
    };
    AISDK.prototype.createSeek = function (owner, target, weight) {
        if (weight === void 0) { weight = 1; }
        return new Seek_js_1.Seek(owner, target, weight);
    };
    AISDK.prototype.createFlee = function (owner, target, panicDistance, weight) {
        if (panicDistance === void 0) { panicDistance = 10; }
        if (weight === void 0) { weight = 1; }
        return new Flee_js_1.Flee(owner, target, panicDistance, weight);
    };
    AISDK.prototype.createArrival = function (owner, target, slowingDistance, stopDistance, weight) {
        if (slowingDistance === void 0) { slowingDistance = 5; }
        if (stopDistance === void 0) { stopDistance = 0.5; }
        if (weight === void 0) { weight = 1; }
        return new Arrival_js_1.Arrival(owner, target, slowingDistance, stopDistance, weight);
    };
    AISDK.prototype.createWander = function (owner, wanderRadius, wanderDistance, wanderJitter, weight) {
        if (wanderRadius === void 0) { wanderRadius = 2; }
        if (wanderDistance === void 0) { wanderDistance = 5; }
        if (wanderJitter === void 0) { wanderJitter = 0.5; }
        if (weight === void 0) { weight = 1; }
        return new Wander_js_1.Wander(owner, wanderRadius, wanderDistance, wanderJitter, weight);
    };
    AISDK.prototype.createPursuit = function (owner, target, maxPredictionTime, weight) {
        if (maxPredictionTime === void 0) { maxPredictionTime = 1; }
        if (weight === void 0) { weight = 1; }
        return new Pursuit_js_1.Pursuit(owner, target, maxPredictionTime, weight);
    };
    AISDK.prototype.createEvade = function (owner, target, maxPredictionTime, panicDistance, weight) {
        if (maxPredictionTime === void 0) { maxPredictionTime = 1; }
        if (panicDistance === void 0) { panicDistance = 10; }
        if (weight === void 0) { weight = 1; }
        return new Evade_js_1.Evade(owner, target, maxPredictionTime, panicDistance, weight);
    };
    AISDK.prototype.createObstacleAvoidance = function (owner, avoidanceDistance, lateralForce, brakingWeight, weight) {
        if (avoidanceDistance === void 0) { avoidanceDistance = 5; }
        if (lateralForce === void 0) { lateralForce = 10; }
        if (brakingWeight === void 0) { brakingWeight = 2; }
        if (weight === void 0) { weight = 1; }
        return new ObstacleAvoidance_js_1.ObstacleAvoidance(owner, avoidanceDistance, lateralForce, brakingWeight, weight);
    };
    AISDK.prototype.createPerceptionSystem = function (owner) {
        return new PerceptionSystem_js_1.PerceptionSystem(owner);
    };
    AISDK.prototype.createVisionSensor = function (owner, range, fieldOfView) {
        if (range === void 0) { range = 10; }
        if (fieldOfView === void 0) { fieldOfView = 90; }
        return new VisionSensor_js_1.VisionSensor(owner, range, fieldOfView);
    };
    AISDK.prototype.createHearingSensor = function (owner, range) {
        if (range === void 0) { range = 15; }
        return new HearingSensor_js_1.HearingSensor(owner, range);
    };
    AISDK.prototype.createMemorySensor = function (owner, memoryDuration) {
        if (memoryDuration === void 0) { memoryDuration = 30; }
        return new MemorySensor_js_1.MemorySensor(owner, memoryDuration);
    };
    AISDK.prototype.createBlackboard = function () {
        return this.manager.getFactory().createBlackboard();
    };
    AISDK.prototype.createBrain = function (agent) {
        return this.manager.getFactory().createBrain(agent);
    };
    AISDK.prototype.createAIContext = function (agent, deltaTime) {
        if (deltaTime === void 0) { deltaTime = 0; }
        return new AIContext_js_1.AIContext(agent, deltaTime);
    };
    return AISDK;
}());
exports.AISDK = AISDK;
