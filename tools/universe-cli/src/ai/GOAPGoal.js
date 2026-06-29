"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GOAPGoal = void 0;
var GOAPWorldState_js_1 = require("./GOAPWorldState.js");
var GOAPGoal = /** @class */ (function () {
    function GOAPGoal(id, name, priority) {
        if (priority === void 0) { priority = 1; }
        this.id = id;
        this.name = name;
        this.priority = priority;
        this.targetState = new GOAPWorldState_js_1.GOAPWorldState();
        this.enabled = true;
    }
    GOAPGoal.prototype.setTargetState = function (state) {
        this.targetState = state;
    };
    GOAPGoal.prototype.getTargetState = function () {
        return this.targetState;
    };
    GOAPGoal.prototype.isRelevant = function (worldState) {
        return !this.isSatisfied(worldState);
    };
    GOAPGoal.prototype.isSatisfied = function (worldState) {
        return true;
    };
    GOAPGoal.prototype.setPriority = function (priority) {
        this.priority = Math.max(0, priority);
    };
    GOAPGoal.prototype.getPriority = function () {
        return this.priority;
    };
    GOAPGoal.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    GOAPGoal.prototype.isEnabled = function () {
        return this.enabled;
    };
    GOAPGoal.prototype.clone = function () {
        var clone = new GOAPGoal(this.id, this.name, this.priority);
        clone.targetState = this.targetState.clone();
        clone.enabled = this.enabled;
        return clone;
    };
    return GOAPGoal;
}());
exports.GOAPGoal = GOAPGoal;
