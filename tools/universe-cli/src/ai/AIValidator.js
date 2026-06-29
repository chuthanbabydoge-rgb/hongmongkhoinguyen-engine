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
exports.AIValidator = exports.ValidationResult = void 0;
var ValidationResult = /** @class */ (function () {
    function ValidationResult(valid) {
        if (valid === void 0) { valid = true; }
        this.valid = valid;
        this.errors = [];
        this.warnings = [];
    }
    ValidationResult.prototype.addError = function (message) {
        this.errors.push(message);
        this.valid = false;
    };
    ValidationResult.prototype.addWarning = function (message) {
        this.warnings.push(message);
    };
    ValidationResult.prototype.getErrors = function () {
        return __spreadArray([], this.errors, true);
    };
    ValidationResult.prototype.getWarnings = function () {
        return __spreadArray([], this.warnings, true);
    };
    ValidationResult.prototype.isValid = function () {
        return this.valid;
    };
    return ValidationResult;
}());
exports.ValidationResult = ValidationResult;
var AIValidator = /** @class */ (function () {
    function AIValidator() {
        this.enabled = true;
    }
    AIValidator.prototype.validateAgent = function (agent) {
        var result = new ValidationResult();
        if (!agent.id) {
            result.addError("Agent ID is required");
        }
        if (!agent.name) {
            result.addError("Agent name is required");
        }
        if (!agent.brain) {
            result.addWarning("Agent has no brain");
        }
        if (!agent.blackboard) {
            result.addWarning("Agent has no blackboard");
        }
        return result;
    };
    AIValidator.prototype.validateBehaviorTree = function (tree) {
        var result = new ValidationResult();
        if (!tree.id) {
            result.addError("BehaviorTree ID is required");
        }
        if (!tree.name) {
            result.addError("BehaviorTree name is required");
        }
        if (!tree.root) {
            result.addError("BehaviorTree has no root node");
        }
        return result;
    };
    AIValidator.prototype.validateStateMachine = function (machine) {
        var result = new ValidationResult();
        if (!machine.id) {
            result.addError("StateMachine ID is required");
        }
        if (!machine.name) {
            result.addError("StateMachine name is required");
        }
        if (machine.states.size === 0) {
            result.addError("StateMachine has no states");
        }
        if (!machine.currentState && machine.states.size > 0) {
            result.addWarning("StateMachine has no current state");
        }
        return result;
    };
    AIValidator.prototype.validateUtilityAI = function (utilityAI) {
        var result = new ValidationResult();
        if (utilityAI.actions.length === 0) {
            result.addWarning("UtilityAI has no actions");
        }
        return result;
    };
    AIValidator.prototype.validateGOAPPlanner = function (planner) {
        var result = new ValidationResult();
        if (planner.actions.length === 0) {
            result.addWarning("GOAPPlanner has no actions");
        }
        if (planner.goals.length === 0) {
            result.addWarning("GOAPPlanner has no goals");
        }
        return result;
    };
    AIValidator.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AIValidator.prototype.isEnabled = function () {
        return this.enabled;
    };
    AIValidator.prototype.clone = function () {
        var clone = new AIValidator();
        clone.enabled = this.enabled;
        return clone;
    };
    return AIValidator;
}());
exports.AIValidator = AIValidator;
