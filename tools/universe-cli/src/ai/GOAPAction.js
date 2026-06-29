"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.GOAPAction = void 0;
var GOAPAction = /** @class */ (function () {
    function GOAPAction(id, name, cost, callback) {
        if (cost === void 0) { cost = 1; }
        if (callback === void 0) { callback = function () { }; }
        this.id = id;
        this.name = name;
        this.cost = cost;
        this.preconditions = new Map();
        this.effects = new Map();
        this.callback = callback;
        this.enabled = true;
    }
    GOAPAction.prototype.addPrecondition = function (key, value) {
        this.preconditions.set(key, value);
    };
    GOAPAction.prototype.removePrecondition = function (key) {
        this.preconditions.delete(key);
    };
    GOAPAction.prototype.getPrecondition = function (key) {
        return this.preconditions.get(key);
    };
    GOAPAction.prototype.getPreconditions = function () {
        return new Map(this.preconditions);
    };
    GOAPAction.prototype.addEffect = function (key, value) {
        this.effects.set(key, value);
    };
    GOAPAction.prototype.removeEffect = function (key) {
        this.effects.delete(key);
    };
    GOAPAction.prototype.getEffect = function (key) {
        return this.effects.get(key);
    };
    GOAPAction.prototype.getEffects = function () {
        return new Map(this.effects);
    };
    GOAPAction.prototype.canExecute = function (worldState) {
        if (!this.enabled) {
            return false;
        }
        for (var _i = 0, _a = this.preconditions; _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            var stateValue = worldState.get(key);
            if (stateValue !== value) {
                return false;
            }
        }
        return true;
    };
    GOAPAction.prototype.apply = function (worldState) {
        var newState = worldState.clone();
        for (var _i = 0, _a = this.effects; _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            newState.set(key, value);
        }
        return newState;
    };
    GOAPAction.prototype.execute = function () {
        if (this.enabled) {
            this.callback();
        }
    };
    GOAPAction.prototype.setCost = function (cost) {
        this.cost = Math.max(0, cost);
    };
    GOAPAction.prototype.getCost = function () {
        return this.cost;
    };
    GOAPAction.prototype.setCallback = function (callback) {
        this.callback = callback;
    };
    GOAPAction.prototype.getCallback = function () {
        return this.callback;
    };
    GOAPAction.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    GOAPAction.prototype.isEnabled = function () {
        return this.enabled;
    };
    GOAPAction.prototype.clone = function () {
        var clone = new GOAPAction(this.id, this.name, this.cost, this.callback);
        clone.preconditions = new Map(this.preconditions);
        clone.effects = new Map(this.effects);
        clone.enabled = this.enabled;
        return clone;
    };
    return GOAPAction;
}());
exports.GOAPAction = GOAPAction;
