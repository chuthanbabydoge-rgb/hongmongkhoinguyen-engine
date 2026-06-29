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
exports.AnimatorController = void 0;
var AnimatorParameter_js_1 = require("./AnimatorParameter.js");
var AnimationLayer_js_1 = require("./AnimationLayer.js");
var AnimatorController = /** @class */ (function () {
    function AnimatorController() {
        this.states = new Map();
        this.transitions = [];
        this.parameters = new Map();
        this.layers = [];
        this.defaultState = null;
        this.addLayer(new AnimationLayer_js_1.AnimationLayer("Base Layer", 0));
    }
    AnimatorController.prototype.addState = function (state) {
        this.states.set(state.name, state);
        if (this.defaultState === null) {
            this.defaultState = state.name;
        }
    };
    AnimatorController.prototype.getState = function (name) {
        return this.states.get(name);
    };
    AnimatorController.prototype.removeState = function (name) {
        this.states.delete(name);
        this.transitions = this.transitions.filter(function (t) { return t.sourceState !== name && t.destinationState !== name; });
        if (this.defaultState === name) {
            this.defaultState = this.states.size > 0 ? Array.from(this.states.keys())[0] : null;
        }
    };
    AnimatorController.prototype.getStates = function () {
        return Array.from(this.states.values());
    };
    AnimatorController.prototype.addTransition = function (transition) {
        this.transitions.push(transition);
    };
    AnimatorController.prototype.removeTransition = function (transition) {
        var index = this.transitions.indexOf(transition);
        if (index !== -1) {
            this.transitions.splice(index, 1);
        }
    };
    AnimatorController.prototype.getTransitions = function () {
        return __spreadArray([], this.transitions, true);
    };
    AnimatorController.prototype.getTransitionsFrom = function (state) {
        return this.transitions.filter(function (t) { return t.sourceState === state; });
    };
    AnimatorController.prototype.getTransitionsTo = function (state) {
        return this.transitions.filter(function (t) { return t.destinationState === state; });
    };
    AnimatorController.prototype.addParameter = function (name, type) {
        this.parameters.set(name, new AnimatorParameter_js_1.AnimatorParameter(name, type));
    };
    AnimatorController.prototype.getParameter = function (name) {
        return this.parameters.get(name);
    };
    AnimatorController.prototype.removeParameter = function (name) {
        this.parameters.delete(name);
    };
    AnimatorController.prototype.getParameters = function () {
        return Array.from(this.parameters.values());
    };
    AnimatorController.prototype.setBool = function (name, value) {
        var param = this.parameters.get(name);
        if (param) {
            param.setBool(value);
        }
    };
    AnimatorController.prototype.setInt = function (name, value) {
        var param = this.parameters.get(name);
        if (param) {
            param.setInt(value);
        }
    };
    AnimatorController.prototype.setFloat = function (name, value) {
        var param = this.parameters.get(name);
        if (param) {
            param.setFloat(value);
        }
    };
    AnimatorController.prototype.setTrigger = function (name) {
        var param = this.parameters.get(name);
        if (param) {
            param.setTrigger();
        }
    };
    AnimatorController.prototype.resetTrigger = function (name) {
        var param = this.parameters.get(name);
        if (param) {
            param.resetTrigger();
        }
    };
    AnimatorController.prototype.addLayer = function (layer) {
        this.layers.push(layer);
    };
    AnimatorController.prototype.removeLayer = function (index) {
        if (index >= 0 && index < this.layers.length) {
            this.layers.splice(index, 1);
        }
    };
    AnimatorController.prototype.getLayers = function () {
        return __spreadArray([], this.layers, true);
    };
    AnimatorController.prototype.getLayer = function (index) {
        return this.layers[index];
    };
    AnimatorController.prototype.setDefaultState = function (state) {
        if (this.states.has(state)) {
            this.defaultState = state;
        }
    };
    AnimatorController.prototype.getDefaultState = function () {
        return this.defaultState;
    };
    AnimatorController.prototype.clone = function () {
        var clone = new AnimatorController();
        for (var _i = 0, _a = this.states.values(); _i < _a.length; _i++) {
            var state = _a[_i];
            clone.addState(state.clone());
        }
        for (var _b = 0, _c = this.transitions; _b < _c.length; _b++) {
            var transition = _c[_b];
            clone.addTransition(transition.clone());
        }
        for (var _d = 0, _e = this.parameters.values(); _d < _e.length; _d++) {
            var parameter = _e[_d];
            clone.parameters.set(parameter.name, parameter.clone());
        }
        clone.layers = this.layers.map(function (l) { return l.clone(); });
        clone.defaultState = this.defaultState;
        return clone;
    };
    return AnimatorController;
}());
exports.AnimatorController = AnimatorController;
