"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.Animator = void 0;
var events_1 = require("events");
var AnimationPose_js_1 = require("./AnimationPose.js");
var AnimationLogger_js_1 = require("./AnimationLogger.js");
var Animator = /** @class */ (function (_super) {
    __extends(Animator, _super);
    function Animator(controller) {
        var _this = _super.call(this) || this;
        _this.currentState = null;
        _this.normalizedTime = 0;
        _this.playbackSpeed = 1.0;
        _this.enabled = true;
        _this.controller = controller;
        _this.logger = new AnimationLogger_js_1.AnimationLogger();
        var defaultState = controller.getDefaultState();
        if (defaultState) {
            _this.currentState = defaultState;
        }
        return _this;
    }
    Animator.prototype.setController = function (controller) {
        this.controller = controller;
        var defaultState = controller.getDefaultState();
        if (defaultState) {
            this.currentState = defaultState;
        }
    };
    Animator.prototype.getController = function () {
        return this.controller;
    };
    Animator.prototype.getCurrentState = function () {
        return this.currentState;
    };
    Animator.prototype.getCurrentStateObject = function () {
        if (this.currentState) {
            return this.controller.getState(this.currentState);
        }
        return undefined;
    };
    Animator.prototype.getCurrentClip = function () {
        var _a;
        var state = this.getCurrentStateObject();
        return ((_a = state === null || state === void 0 ? void 0 : state.motion) === null || _a === void 0 ? void 0 : _a.id) || null;
    };
    Animator.prototype.getRemainingTime = function () {
        var state = this.getCurrentStateObject();
        if (state === null || state === void 0 ? void 0 : state.motion) {
            return state.motion.duration * (1 - this.normalizedTime);
        }
        return 0;
    };
    Animator.prototype.getNormalizedTime = function () {
        return this.normalizedTime;
    };
    Animator.prototype.setNormalizedTime = function (time) {
        this.normalizedTime = Math.max(0, Math.min(1, time));
    };
    Animator.prototype.setPlaybackSpeed = function (speed) {
        this.playbackSpeed = Math.max(0, speed);
    };
    Animator.prototype.getPlaybackSpeed = function () {
        return this.playbackSpeed;
    };
    Animator.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    Animator.prototype.isEnabled = function () {
        return this.enabled;
    };
    Animator.prototype.play = function (stateName) {
        if (this.controller.getState(stateName)) {
            this.currentState = stateName;
            this.normalizedTime = 0;
            this.emit("stateChanged", stateName);
            this.logger.info("Playing state: ".concat(stateName));
        }
    };
    Animator.prototype.pause = function () {
        this.playbackSpeed = 0;
        this.emit("paused");
        this.logger.info("Animation paused");
    };
    Animator.prototype.resume = function () {
        this.playbackSpeed = 1.0;
        this.emit("resumed");
        this.logger.info("Animation resumed");
    };
    Animator.prototype.stop = function () {
        this.normalizedTime = 0;
        this.playbackSpeed = 0;
        this.emit("stopped");
        this.logger.info("Animation stopped");
    };
    Animator.prototype.crossFade = function (stateName, duration) {
        if (this.controller.getState(stateName)) {
            this.currentState = stateName;
            this.normalizedTime = 0;
            this.emit("crossFade", { stateName: stateName, duration: duration });
            this.logger.info("Cross-fading to state: ".concat(stateName, " over ").concat(duration, "s"));
        }
    };
    Animator.prototype.setBool = function (name, value) {
        this.controller.setBool(name, value);
    };
    Animator.prototype.setInt = function (name, value) {
        this.controller.setInt(name, value);
    };
    Animator.prototype.setFloat = function (name, value) {
        this.controller.setFloat(name, value);
    };
    Animator.prototype.setTrigger = function (name) {
        this.controller.setTrigger(name);
    };
    Animator.prototype.resetTrigger = function (name) {
        this.controller.resetTrigger(name);
    };
    Animator.prototype.getBool = function (name) {
        var param = this.controller.getParameter(name);
        return (param === null || param === void 0 ? void 0 : param.getBool()) || false;
    };
    Animator.prototype.getInt = function (name) {
        var param = this.controller.getParameter(name);
        return (param === null || param === void 0 ? void 0 : param.getInt()) || 0;
    };
    Animator.prototype.getFloat = function (name) {
        var param = this.controller.getParameter(name);
        return (param === null || param === void 0 ? void 0 : param.getFloat()) || 0;
    };
    Animator.prototype.getLayerWeight = function (layerIndex) {
        var layer = this.controller.getLayer(layerIndex);
        return (layer === null || layer === void 0 ? void 0 : layer.getWeight()) || 0;
    };
    Animator.prototype.setLayerWeight = function (layerIndex, weight) {
        var layer = this.controller.getLayer(layerIndex);
        if (layer) {
            layer.setWeight(weight);
        }
    };
    Animator.prototype.update = function (deltaTime) {
        if (!this.enabled || this.playbackSpeed === 0) {
            return;
        }
        var state = this.getCurrentStateObject();
        if (state === null || state === void 0 ? void 0 : state.motion) {
            var effectiveSpeed = state.getEffectiveSpeed() * this.playbackSpeed;
            var delta = (deltaTime * effectiveSpeed) / state.motion.duration;
            this.normalizedTime += delta;
            if (this.normalizedTime >= 1) {
                if (state.motion.loop) {
                    this.normalizedTime = this.normalizedTime % 1;
                }
                else {
                    this.normalizedTime = 1;
                }
            }
            this.checkTransitions();
        }
    };
    Animator.prototype.checkTransitions = function () {
        if (!this.currentState) {
            return;
        }
        var transitions = this.controller.getTransitionsFrom(this.currentState);
        var parameters = new Map(this.controller.getParameters().map(function (p) { return [p.name, p]; }));
        for (var _i = 0, transitions_1 = transitions; _i < transitions_1.length; _i++) {
            var transition = transitions_1[_i];
            if (transition.evaluate(parameters)) {
                var exitTime = transition.getExitTime();
                if (this.normalizedTime >= exitTime || !transition.shouldExit()) {
                    this.crossFade(transition.destinationState, transition.getDuration());
                    break;
                }
            }
        }
    };
    Animator.prototype.getCurrentPose = function () {
        var state = this.getCurrentStateObject();
        if (state === null || state === void 0 ? void 0 : state.motion) {
            var pose = new AnimationPose_js_1.AnimationPose();
            var sampled = state.motion.sample(this.normalizedTime * state.motion.duration);
            for (var _i = 0, sampled_1 = sampled; _i < sampled_1.length; _i++) {
                var _a = sampled_1[_i], property = _a[0], value = _a[1];
                pose.setBoneTransform(property, value);
            }
            return pose;
        }
        return null;
    };
    Animator.prototype.clone = function () {
        var clone = new Animator(this.controller.clone());
        clone.currentState = this.currentState;
        clone.normalizedTime = this.normalizedTime;
        clone.playbackSpeed = this.playbackSpeed;
        clone.enabled = this.enabled;
        return clone;
    };
    return Animator;
}(events_1.EventEmitter));
exports.Animator = Animator;
