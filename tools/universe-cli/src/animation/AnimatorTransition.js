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
exports.ConditionMode = exports.TransitionCondition = exports.AnimatorTransition = exports.TransitionInterruptSource = void 0;
var TransitionInterruptSource;
(function (TransitionInterruptSource) {
    TransitionInterruptSource["None"] = "none";
    TransitionInterruptSource["CurrentState"] = "current_state";
    TransitionInterruptSource["NextState"] = "next_state";
    TransitionInterruptSource["CurrentStateThenNextState"] = "current_state_then_next_state";
    TransitionInterruptSource["AnyState"] = "any_state";
})(TransitionInterruptSource || (exports.TransitionInterruptSource = TransitionInterruptSource = {}));
var AnimatorTransition = /** @class */ (function () {
    function AnimatorTransition(sourceState, destinationState) {
        this.sourceState = sourceState;
        this.destinationState = destinationState;
        this.duration = 0.25;
        this.exitTime = 0.9;
        this.conditions = [];
        this.hasExitTime = true;
        this.canTransitionToSelf = false;
        this.interruptSource = TransitionInterruptSource.None;
        this.priority = 0;
        this.fixedDuration = true;
    }
    AnimatorTransition.prototype.addCondition = function (condition) {
        this.conditions.push(condition);
    };
    AnimatorTransition.prototype.removeCondition = function (index) {
        if (index >= 0 && index < this.conditions.length) {
            this.conditions.splice(index, 1);
        }
    };
    AnimatorTransition.prototype.getConditions = function () {
        return __spreadArray([], this.conditions, true);
    };
    AnimatorTransition.prototype.setDuration = function (duration) {
        this.duration = Math.max(0, duration);
    };
    AnimatorTransition.prototype.getDuration = function () {
        return this.duration;
    };
    AnimatorTransition.prototype.setExitTime = function (time) {
        this.exitTime = Math.max(0, Math.min(1, time));
    };
    AnimatorTransition.prototype.getExitTime = function () {
        return this.exitTime;
    };
    AnimatorTransition.prototype.setHasExitTime = function (has) {
        this.hasExitTime = has;
    };
    AnimatorTransition.prototype.shouldExit = function () {
        return this.hasExitTime;
    };
    AnimatorTransition.prototype.setCanTransitionToSelf = function (can) {
        this.canTransitionToSelf = can;
    };
    AnimatorTransition.prototype.canSelfTransition = function () {
        return this.canTransitionToSelf;
    };
    AnimatorTransition.prototype.setInterruptSource = function (source) {
        this.interruptSource = source;
    };
    AnimatorTransition.prototype.getInterruptSource = function () {
        return this.interruptSource;
    };
    AnimatorTransition.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    AnimatorTransition.prototype.getPriority = function () {
        return this.priority;
    };
    AnimatorTransition.prototype.setFixedDuration = function (fixed) {
        this.fixedDuration = fixed;
    };
    AnimatorTransition.prototype.isFixedDuration = function () {
        return this.fixedDuration;
    };
    AnimatorTransition.prototype.evaluate = function (parameters) {
        if (this.conditions.length === 0) {
            return true;
        }
        return this.conditions.every(function (condition) { return condition.evaluate(parameters); });
    };
    AnimatorTransition.prototype.clone = function () {
        var clone = new AnimatorTransition(this.sourceState, this.destinationState);
        clone.duration = this.duration;
        clone.exitTime = this.exitTime;
        clone.hasExitTime = this.hasExitTime;
        clone.canTransitionToSelf = this.canTransitionToSelf;
        clone.interruptSource = this.interruptSource;
        clone.priority = this.priority;
        clone.fixedDuration = this.fixedDuration;
        clone.conditions = this.conditions.map(function (c) { return c.clone(); });
        return clone;
    };
    return AnimatorTransition;
}());
exports.AnimatorTransition = AnimatorTransition;
var TransitionCondition = /** @class */ (function () {
    function TransitionCondition(parameter, mode, threshold) {
        if (threshold === void 0) { threshold = 0; }
        this.parameter = parameter;
        this.mode = mode;
        this.threshold = threshold;
        this.trigger = false;
    }
    TransitionCondition.prototype.setTrigger = function (trigger) {
        this.trigger = trigger;
    };
    TransitionCondition.prototype.evaluate = function (parameters) {
        var param = parameters.get(this.parameter);
        if (!param) {
            return false;
        }
        switch (this.mode) {
            case ConditionMode.If:
                return param.getBool();
            case ConditionMode.IfNot:
                return !param.getBool();
            case ConditionMode.Greater:
                return param.getFloat() > this.threshold;
            case ConditionMode.Less:
                return param.getFloat() < this.threshold;
            case ConditionMode.Equals:
                return Math.abs(param.getFloat() - this.threshold) < 0.0001;
            case ConditionMode.NotEquals:
                return Math.abs(param.getFloat() - this.threshold) >= 0.0001;
            case ConditionMode.Trigger:
                return param.getTrigger();
            default:
                return false;
        }
    };
    TransitionCondition.prototype.clone = function () {
        var clone = new TransitionCondition(this.parameter, this.mode, this.threshold);
        clone.trigger = this.trigger;
        return clone;
    };
    return TransitionCondition;
}());
exports.TransitionCondition = TransitionCondition;
var ConditionMode;
(function (ConditionMode) {
    ConditionMode["If"] = "if";
    ConditionMode["IfNot"] = "if_not";
    ConditionMode["Greater"] = "greater";
    ConditionMode["Less"] = "less";
    ConditionMode["Equals"] = "equals";
    ConditionMode["NotEquals"] = "not_equals";
    ConditionMode["Trigger"] = "trigger";
})(ConditionMode || (exports.ConditionMode = ConditionMode = {}));
