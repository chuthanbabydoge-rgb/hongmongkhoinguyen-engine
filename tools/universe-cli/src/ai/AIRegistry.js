"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIRegistry = void 0;
var AIRegistry = /** @class */ (function () {
    function AIRegistry() {
        this.ais = new Map();
        this.agents = new Map();
        this.behaviorTrees = new Map();
        this.stateMachines = new Map();
        this.utilityAIs = new Map();
        this.goapPlanners = new Map();
    }
    AIRegistry.getInstance = function () {
        if (!AIRegistry.instance) {
            AIRegistry.instance = new AIRegistry();
        }
        return AIRegistry.instance;
    };
    AIRegistry.prototype.registerAI = function (ai) {
        this.ais.set(ai.id, ai);
    };
    AIRegistry.prototype.unregisterAI = function (id) {
        this.ais.delete(id);
    };
    AIRegistry.prototype.getAI = function (id) {
        return this.ais.get(id) || null;
    };
    AIRegistry.prototype.getAllAIs = function () {
        return Array.from(this.ais.values());
    };
    AIRegistry.prototype.registerAgent = function (agent) {
        this.agents.set(agent.id, agent);
    };
    AIRegistry.prototype.unregisterAgent = function (id) {
        this.agents.delete(id);
    };
    AIRegistry.prototype.getAgent = function (id) {
        return this.agents.get(id) || null;
    };
    AIRegistry.prototype.getAllAgents = function () {
        return Array.from(this.agents.values());
    };
    AIRegistry.prototype.registerBehaviorTree = function (tree) {
        this.behaviorTrees.set(tree.id, tree);
    };
    AIRegistry.prototype.unregisterBehaviorTree = function (id) {
        this.behaviorTrees.delete(id);
    };
    AIRegistry.prototype.getBehaviorTree = function (id) {
        return this.behaviorTrees.get(id) || null;
    };
    AIRegistry.prototype.getAllBehaviorTrees = function () {
        return Array.from(this.behaviorTrees.values());
    };
    AIRegistry.prototype.registerStateMachine = function (machine) {
        this.stateMachines.set(machine.id, machine);
    };
    AIRegistry.prototype.unregisterStateMachine = function (id) {
        this.stateMachines.delete(id);
    };
    AIRegistry.prototype.getStateMachine = function (id) {
        return this.stateMachines.get(id) || null;
    };
    AIRegistry.prototype.getAllStateMachines = function () {
        return Array.from(this.stateMachines.values());
    };
    AIRegistry.prototype.registerUtilityAI = function (utilityAI) {
        this.utilityAIs.set(utilityAI.constructor.name, utilityAI);
    };
    AIRegistry.prototype.unregisterUtilityAI = function (name) {
        this.utilityAIs.delete(name);
    };
    AIRegistry.prototype.getUtilityAI = function (name) {
        return this.utilityAIs.get(name) || null;
    };
    AIRegistry.prototype.getAllUtilityAIs = function () {
        return Array.from(this.utilityAIs.values());
    };
    AIRegistry.prototype.registerGOAPPlanner = function (planner) {
        this.goapPlanners.set(planner.constructor.name, planner);
    };
    AIRegistry.prototype.unregisterGOAPPlanner = function (name) {
        this.goapPlanners.delete(name);
    };
    AIRegistry.prototype.getGOAPPlanner = function (name) {
        return this.goapPlanners.get(name) || null;
    };
    AIRegistry.prototype.getAllGOAPPlanners = function () {
        return Array.from(this.goapPlanners.values());
    };
    AIRegistry.prototype.clear = function () {
        this.ais.clear();
        this.agents.clear();
        this.behaviorTrees.clear();
        this.stateMachines.clear();
        this.utilityAIs.clear();
        this.goapPlanners.clear();
    };
    return AIRegistry;
}());
exports.AIRegistry = AIRegistry;
