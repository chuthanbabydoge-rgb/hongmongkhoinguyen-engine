"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Transition = void 0;
var Transition = /** @class */ (function () {
    function Transition(id, name, fromState, toState, condition) {
        this.id = id;
        this.name = name;
        this.fromState = fromState;
        this.toState = toState;
        this.condition = condition;
        this.enabled = true;
    }
    Transition.prototype.shouldTrigger = function (agent) {
        return this.enabled && this.condition(agent);
    };
    Transition.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    Transition.prototype.isEnabled = function () {
        return this.enabled;
    };
    Transition.prototype.setCondition = function (condition) {
        this.condition = condition;
    };
    Transition.prototype.getCondition = function () {
        return this.condition;
    };
    Transition.prototype.clone = function () {
        var clone = new Transition(this.id, this.name, this.fromState, this.toState, this.condition);
        clone.enabled = this.enabled;
        return clone;
    };
    return Transition;
}());
exports.Transition = Transition;
