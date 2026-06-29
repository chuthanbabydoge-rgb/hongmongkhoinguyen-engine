"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIFactory = void 0;
var Agent_js_1 = require("./Agent.js");
var BehaviorTree_js_1 = require("./BehaviorTree.js");
var StateMachine_js_1 = require("./StateMachine.js");
var UtilityAI_js_1 = require("./UtilityAI.js");
var GOAPPlanner_js_1 = require("./GOAPPlanner.js");
var Blackboard_js_1 = require("./Blackboard.js");
var Brain_js_1 = require("./Brain.js");
var AIFactory = /** @class */ (function () {
    function AIFactory() {
    }
    AIFactory.getInstance = function () {
        if (!AIFactory.instance) {
            AIFactory.instance = new AIFactory();
        }
        return AIFactory.instance;
    };
    AIFactory.prototype.createAgent = function (id, name, type) {
        var agent = new Agent_js_1.Agent(id, name);
        agent.type = type;
        agent.brain = new Brain_js_1.Brain(agent);
        agent.blackboard = new Blackboard_js_1.Blackboard();
        return agent;
    };
    AIFactory.prototype.createBehaviorTree = function (id, name) {
        return new BehaviorTree_js_1.BehaviorTree(id, name);
    };
    AIFactory.prototype.createStateMachine = function (id, name) {
        return new StateMachine_js_1.StateMachine(id, name);
    };
    AIFactory.prototype.createUtilityAI = function () {
        return new UtilityAI_js_1.UtilityAI();
    };
    AIFactory.prototype.createGOAPPlanner = function (maxDepth) {
        if (maxDepth === void 0) { maxDepth = 10; }
        return new GOAPPlanner_js_1.GOAPPlanner(maxDepth);
    };
    AIFactory.prototype.createBlackboard = function () {
        return new Blackboard_js_1.Blackboard();
    };
    AIFactory.prototype.createBrain = function (agent) {
        return new Brain_js_1.Brain(agent);
    };
    AIFactory.prototype.cloneAgent = function (agent) {
        return agent.clone();
    };
    AIFactory.prototype.cloneBehaviorTree = function (tree) {
        return tree.clone();
    };
    AIFactory.prototype.cloneStateMachine = function (machine) {
        return machine.clone();
    };
    return AIFactory;
}());
exports.AIFactory = AIFactory;
