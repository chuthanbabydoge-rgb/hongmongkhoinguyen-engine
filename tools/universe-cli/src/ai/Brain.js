"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Brain = exports.BrainType = void 0;
var BrainType;
(function (BrainType) {
    BrainType["BehaviorTree"] = "behavior_tree";
    BrainType["StateMachine"] = "state_machine";
    BrainType["UtilityAI"] = "utility_ai";
    BrainType["GOAP"] = "goap";
    BrainType["Hybrid"] = "hybrid";
})(BrainType || (exports.BrainType = BrainType = {}));
var Brain = /** @class */ (function () {
    function Brain(owner) {
        this.owner = owner;
        this.type = BrainType.BehaviorTree;
        this.behaviorTree = null;
        this.stateMachine = null;
        this.utilityAI = null;
        this.goapPlanner = null;
        this.enabled = true;
    }
    Brain.prototype.setType = function (type) {
        this.type = type;
    };
    Brain.prototype.getType = function () {
        return this.type;
    };
    Brain.prototype.setBehaviorTree = function (tree) {
        this.behaviorTree = tree;
        this.type = BrainType.BehaviorTree;
    };
    Brain.prototype.getBehaviorTree = function () {
        return this.behaviorTree;
    };
    Brain.prototype.setStateMachine = function (machine) {
        this.stateMachine = machine;
        this.type = BrainType.StateMachine;
    };
    Brain.prototype.getStateMachine = function () {
        return this.stateMachine;
    };
    Brain.prototype.setUtilityAI = function (utilityAI) {
        this.utilityAI = utilityAI;
        this.type = BrainType.UtilityAI;
    };
    Brain.prototype.getUtilityAI = function () {
        return this.utilityAI;
    };
    Brain.prototype.setGOAPPlanner = function (planner) {
        this.goapPlanner = planner;
        this.type = BrainType.GOAP;
    };
    Brain.prototype.getGOAPPlanner = function () {
        return this.goapPlanner;
    };
    Brain.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    Brain.prototype.isEnabled = function () {
        return this.enabled;
    };
    Brain.prototype.think = function (deltaTime) {
        if (!this.enabled) {
            return;
        }
        switch (this.type) {
            case BrainType.BehaviorTree:
                if (this.behaviorTree) {
                    this.behaviorTree.tick(this.owner, deltaTime);
                }
                break;
            case BrainType.StateMachine:
                if (this.stateMachine) {
                    this.stateMachine.update(this.owner, deltaTime);
                }
                break;
            case BrainType.UtilityAI:
                if (this.utilityAI) {
                    this.utilityAI.evaluate(this.owner);
                }
                break;
            case BrainType.GOAP:
                if (this.goapPlanner) {
                    this.goapPlanner.plan(this.owner);
                }
                break;
            case BrainType.Hybrid:
                this.thinkHybrid(deltaTime);
                break;
        }
    };
    Brain.prototype.thinkHybrid = function (deltaTime) {
        if (this.behaviorTree) {
            this.behaviorTree.tick(this.owner, deltaTime);
        }
        if (this.stateMachine) {
            this.stateMachine.update(this.owner, deltaTime);
        }
        if (this.utilityAI) {
            this.utilityAI.evaluate(this.owner);
        }
    };
    Brain.prototype.clone = function () {
        var clone = new Brain(this.owner);
        clone.type = this.type;
        clone.behaviorTree = this.behaviorTree ? this.behaviorTree.clone() : null;
        clone.stateMachine = this.stateMachine ? this.stateMachine.clone() : null;
        clone.utilityAI = this.utilityAI;
        clone.goapPlanner = this.goapPlanner;
        clone.enabled = this.enabled;
        return clone;
    };
    return Brain;
}());
exports.Brain = Brain;
