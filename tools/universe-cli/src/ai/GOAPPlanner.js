"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.GOAPPlanner = void 0;
var GOAPWorldState_js_1 = require("./GOAPWorldState.js");
var GOAPPlanner = /** @class */ (function () {
    function GOAPPlanner(maxDepth) {
        if (maxDepth === void 0) { maxDepth = 10; }
        this.actions = [];
        this.goals = [];
        this.enabled = true;
        this.maxDepth = maxDepth;
    }
    GOAPPlanner.prototype.addAction = function (action) {
        this.actions.push(action);
    };
    GOAPPlanner.prototype.removeAction = function (action) {
        var index = this.actions.indexOf(action);
        if (index > -1) {
            this.actions.splice(index, 1);
        }
    };
    GOAPPlanner.prototype.getActions = function () {
        return __spreadArray([], this.actions, true);
    };
    GOAPPlanner.prototype.addGoal = function (goal) {
        this.goals.push(goal);
    };
    GOAPPlanner.prototype.removeGoal = function (goal) {
        var index = this.goals.indexOf(goal);
        if (index > -1) {
            this.goals.splice(index, 1);
        }
    };
    GOAPPlanner.prototype.getGoals = function () {
        return __spreadArray([], this.goals, true);
    };
    GOAPPlanner.prototype.plan = function (agent) {
        if (!this.enabled) {
            return null;
        }
        var worldState = this.getWorldState(agent);
        var bestGoal = this.selectBestGoal(worldState);
        if (!bestGoal) {
            return null;
        }
        return this.findPlan(worldState, bestGoal);
    };
    GOAPPlanner.prototype.getWorldState = function (agent) {
        return new GOAPWorldState_js_1.GOAPWorldState();
    };
    GOAPPlanner.prototype.selectBestGoal = function (worldState) {
        var bestGoal = null;
        var bestPriority = -Infinity;
        for (var _i = 0, _a = this.goals; _i < _a.length; _i++) {
            var goal = _a[_i];
            if (goal.isRelevant(worldState) && goal.getPriority() > bestPriority) {
                bestPriority = goal.getPriority();
                bestGoal = goal;
            }
        }
        return bestGoal;
    };
    GOAPPlanner.prototype.findPlan = function (worldState, goal) {
        var goalState = goal.getTargetState();
        var plan = this.search(worldState, goalState, 0, []);
        return plan.length > 0 ? plan : null;
    };
    GOAPPlanner.prototype.search = function (currentState, goalState, depth, currentPlan) {
        if (depth >= this.maxDepth) {
            return [];
        }
        if (this.satisfiesGoal(currentState, goalState)) {
            return currentPlan;
        }
        for (var _i = 0, _a = this.actions; _i < _a.length; _i++) {
            var action = _a[_i];
            if (action.canExecute(currentState)) {
                var newState = action.apply(currentState);
                var newPlan = __spreadArray(__spreadArray([], currentPlan, true), [action], false);
                var result = this.search(newState, goalState, depth + 1, newPlan);
                if (result.length > 0) {
                    return result;
                }
            }
        }
        return [];
    };
    GOAPPlanner.prototype.satisfiesGoal = function (currentState, goalState) {
        return true;
    };
    GOAPPlanner.prototype.setMaxDepth = function (depth) {
        this.maxDepth = Math.max(1, depth);
    };
    GOAPPlanner.prototype.getMaxDepth = function () {
        return this.maxDepth;
    };
    GOAPPlanner.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    GOAPPlanner.prototype.isEnabled = function () {
        return this.enabled;
    };
    GOAPPlanner.prototype.clone = function () {
        var clone = new GOAPPlanner(this.maxDepth);
        clone.actions = this.actions.map(function (a) { return a.clone(); });
        clone.goals = this.goals.map(function (g) { return g.clone(); });
        clone.enabled = this.enabled;
        return clone;
    };
    return GOAPPlanner;
}());
exports.GOAPPlanner = GOAPPlanner;
