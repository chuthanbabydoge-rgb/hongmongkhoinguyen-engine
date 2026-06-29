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
exports.AnimatorParameterType = exports.AnimationStateMachine = void 0;
var AnimatorParameter_js_1 = require("./AnimatorParameter.js");
var AnimationStateMachine = /** @class */ (function () {
    function AnimationStateMachine() {
        this.states = new Map();
        this.transitions = [];
        this.parameters = new Map();
        this.currentState = null;
        this.defaultState = null;
        this.anyStateTransitions = [];
        this.currentState = null;
        this.defaultState = null;
    }
    AnimationStateMachine.prototype.addState = function (state) {
        this.states.set(state.name, state);
        if (this.defaultState === null) {
            this.defaultState = state.name;
        }
    };
    AnimationStateMachine.prototype.getState = function (name) {
        return this.states.get(name);
    };
    AnimationStateMachine.prototype.removeState = function (name) {
        this.states.delete(name);
        this.transitions = this.transitions.filter(function (t) { return t.sourceState !== name && t.destinationState !== name; });
        if (this.defaultState === name) {
            this.defaultState = this.states.size > 0 ? Array.from(this.states.keys())[0] : null;
        }
    };
    AnimationStateMachine.prototype.getStates = function () {
        return Array.from(this.states.values());
    };
    AnimationStateMachine.prototype.addTransition = function (transition) {
        this.transitions.push(transition);
    };
    AnimationStateMachine.prototype.removeTransition = function (transition) {
        var index = this.transitions.indexOf(transition);
        if (index !== -1) {
            this.transitions.splice(index, 1);
        }
    };
    AnimationStateMachine.prototype.getTransitions = function () {
        return __spreadArray([], this.transitions, true);
    };
    AnimationStateMachine.prototype.getTransitionsFrom = function (state) {
        return this.transitions.filter(function (t) { return t.sourceState === state; });
    };
    AnimationStateMachine.prototype.getTransitionsTo = function (state) {
        return this.transitions.filter(function (t) { return t.destinationState === state; });
    };
    AnimationStateMachine.prototype.addAnyStateTransition = function (transition) {
        this.anyStateTransitions.push(transition);
    };
    AnimationStateMachine.prototype.getAnyStateTransitions = function () {
        return __spreadArray([], this.anyStateTransitions, true);
    };
    AnimationStateMachine.prototype.addParameter = function (name, type) {
        this.parameters.set(name, new AnimatorParameter_js_1.AnimatorParameter(name, type));
    };
    AnimationStateMachine.prototype.getParameter = function (name) {
        return this.parameters.get(name);
    };
    AnimationStateMachine.prototype.removeParameter = function (name) {
        this.parameters.delete(name);
    };
    AnimationStateMachine.prototype.getParameters = function () {
        return Array.from(this.parameters.values());
    };
    AnimationStateMachine.prototype.setCurrentState = function (state) {
        if (this.states.has(state)) {
            this.currentState = state;
        }
    };
    AnimationStateMachine.prototype.getCurrentState = function () {
        return this.currentState;
    };
    AnimationStateMachine.prototype.setDefaultState = function (state) {
        if (this.states.has(state)) {
            this.defaultState = state;
        }
    };
    AnimationStateMachine.prototype.getDefaultState = function () {
        return this.defaultState;
    };
    AnimationStateMachine.prototype.update = function (deltaTime) {
        if (!this.currentState) {
            this.currentState = this.defaultState;
            return;
        }
        this.checkTransitions();
    };
    AnimationStateMachine.prototype.checkTransitions = function () {
        if (!this.currentState) {
            return;
        }
        var parameters = new Map();
        for (var _i = 0, _a = this.parameters.values(); _i < _a.length; _i++) {
            var param = _a[_i];
            parameters.set(param.name, param);
        }
        var allTransitions = __spreadArray(__spreadArray([], this.getTransitionsFrom(this.currentState), true), this.anyStateTransitions, true);
        for (var _b = 0, allTransitions_1 = allTransitions; _b < allTransitions_1.length; _b++) {
            var transition = allTransitions_1[_b];
            if (transition.evaluate(parameters)) {
                var exitTime = transition.getExitTime();
                if (!transition.shouldExit() || this.canExit()) {
                    this.currentState = transition.destinationState;
                    break;
                }
            }
        }
    };
    AnimationStateMachine.prototype.canExit = function () {
        return true;
    };
    AnimationStateMachine.prototype.clone = function () {
        var clone = new AnimationStateMachine();
        for (var _i = 0, _a = this.states.values(); _i < _a.length; _i++) {
            var state = _a[_i];
            clone.addState(state.clone());
        }
        for (var _b = 0, _c = this.transitions; _b < _c.length; _b++) {
            var transition = _c[_b];
            clone.addTransition(transition.clone());
        }
        for (var _d = 0, _e = this.anyStateTransitions; _d < _e.length; _d++) {
            var transition = _e[_d];
            clone.addAnyStateTransition(transition.clone());
        }
        for (var _f = 0, _g = this.parameters.values(); _f < _g.length; _f++) {
            var parameter = _g[_f];
            clone.parameters.set(parameter.name, parameter.clone());
        }
        clone.currentState = this.currentState;
        clone.defaultState = this.defaultState;
        return clone;
    };
    return AnimationStateMachine;
}());
exports.AnimationStateMachine = AnimationStateMachine;
var AnimatorParameterType;
(function (AnimatorParameterType) {
    AnimatorParameterType["Bool"] = "bool";
    AnimatorParameterType["Int"] = "int";
    AnimatorParameterType["Float"] = "float";
    AnimatorParameterType["Trigger"] = "trigger";
})(AnimatorParameterType || (exports.AnimatorParameterType = AnimatorParameterType = {}));
