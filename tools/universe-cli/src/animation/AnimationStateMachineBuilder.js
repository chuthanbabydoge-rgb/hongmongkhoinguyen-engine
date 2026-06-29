"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationStateMachineBuilder = void 0;
var AnimationStateMachine_js_1 = require("./AnimationStateMachine.js");
var AnimatorState_js_1 = require("./AnimatorState.js");
var AnimatorTransition_js_1 = require("./AnimatorTransition.js");
var AnimationStateMachineBuilder = /** @class */ (function () {
    function AnimationStateMachineBuilder() {
        this.stateMachine = new AnimationStateMachine_js_1.AnimationStateMachine();
    }
    AnimationStateMachineBuilder.create = function () {
        return new AnimationStateMachineBuilder();
    };
    AnimationStateMachineBuilder.prototype.addState = function (name, type) {
        if (type === void 0) { type = AnimatorState_js_1.AnimatorStateType.Custom; }
        var state = new AnimatorState_js_1.AnimatorState(name, type);
        this.stateMachine.addState(state);
        return this;
    };
    AnimationStateMachineBuilder.prototype.addTransition = function (from, to, duration) {
        if (duration === void 0) { duration = 0.25; }
        var transition = new AnimatorTransition_js_1.AnimatorTransition(from, to);
        transition.setDuration(duration);
        this.stateMachine.addTransition(transition);
        return this;
    };
    AnimationStateMachineBuilder.prototype.addAnyStateTransition = function (to, duration) {
        if (duration === void 0) { duration = 0.25; }
        var transition = new AnimatorTransition_js_1.AnimatorTransition("AnyState", to);
        transition.setDuration(duration);
        this.stateMachine.addAnyStateTransition(transition);
        return this;
    };
    AnimationStateMachineBuilder.prototype.addParameter = function (name, type) {
        this.stateMachine.addParameter(name, type);
        return this;
    };
    AnimationStateMachineBuilder.prototype.setDefaultState = function (state) {
        this.stateMachine.setDefaultState(state);
        return this;
    };
    AnimationStateMachineBuilder.prototype.build = function () {
        return this.stateMachine.clone();
    };
    return AnimationStateMachineBuilder;
}());
exports.AnimationStateMachineBuilder = AnimationStateMachineBuilder;
