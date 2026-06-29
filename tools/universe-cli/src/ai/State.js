"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.State = void 0;
var State = /** @class */ (function () {
    function State(id, name) {
        this.id = id;
        this.name = name;
        this.enabled = true;
    }
    State.prototype.onEnter = function () {
        // Override in subclass
    };
    State.prototype.onExit = function () {
        // Override in subclass
    };
    State.prototype.update = function (agent, deltaTime) {
        // Override in subclass
    };
    State.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    State.prototype.isEnabled = function () {
        return this.enabled;
    };
    State.prototype.clone = function () {
        var clone = new State(this.id, this.name);
        clone.enabled = this.enabled;
        return clone;
    };
    return State;
}());
exports.State = State;
