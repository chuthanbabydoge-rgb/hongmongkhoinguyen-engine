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
exports.StateMachine = void 0;
var StateMachine = /** @class */ (function () {
    function StateMachine(id, name) {
        this.id = id;
        this.name = name;
        this.currentState = null;
        this.states = new Map();
        this.transitions = [];
        this.enabled = true;
        this.globalState = null;
    }
    StateMachine.prototype.addState = function (state) {
        this.states.set(state.id, state);
    };
    StateMachine.prototype.removeState = function (stateId) {
        this.states.delete(stateId);
    };
    StateMachine.prototype.getState = function (stateId) {
        return this.states.get(stateId) || null;
    };
    StateMachine.prototype.getAllStates = function () {
        return Array.from(this.states.values());
    };
    StateMachine.prototype.addTransition = function (transition) {
        this.transitions.push(transition);
    };
    StateMachine.prototype.removeTransition = function (transition) {
        var index = this.transitions.indexOf(transition);
        if (index > -1) {
            this.transitions.splice(index, 1);
        }
    };
    StateMachine.prototype.getTransitions = function () {
        return __spreadArray([], this.transitions, true);
    };
    StateMachine.prototype.setCurrentState = function (state) {
        if (this.currentState) {
            this.currentState.onExit();
        }
        this.currentState = state;
        if (this.currentState) {
            this.currentState.onEnter();
        }
    };
    StateMachine.prototype.getCurrentState = function () {
        return this.currentState;
    };
    StateMachine.prototype.setGlobalState = function (state) {
        this.globalState = state;
    };
    StateMachine.prototype.getGlobalState = function () {
        return this.globalState;
    };
    StateMachine.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    StateMachine.prototype.isEnabled = function () {
        return this.enabled;
    };
    StateMachine.prototype.update = function (agent, deltaTime) {
        if (!this.enabled) {
            return;
        }
        if (this.globalState) {
            this.globalState.update(agent, deltaTime);
        }
        if (this.currentState) {
            this.currentState.update(agent, deltaTime);
        }
        this.checkTransitions(agent);
    };
    StateMachine.prototype.checkTransitions = function (agent) {
        if (!this.currentState) {
            return;
        }
        for (var _i = 0, _a = this.transitions; _i < _a.length; _i++) {
            var transition = _a[_i];
            if (transition.fromState === this.currentState.id && transition.shouldTrigger(agent)) {
                var targetState = this.getState(transition.toState);
                if (targetState) {
                    this.setCurrentState(targetState);
                    break;
                }
            }
        }
    };
    StateMachine.prototype.clone = function () {
        var clone = new StateMachine(this.id, this.name);
        this.states.forEach(function (state, id) {
            clone.addState(state.clone());
        });
        clone.transitions = this.transitions.map(function (t) { return t.clone(); });
        clone.enabled = this.enabled;
        clone.globalState = this.globalState ? this.globalState.clone() : null;
        return clone;
    };
    return StateMachine;
}());
exports.StateMachine = StateMachine;
