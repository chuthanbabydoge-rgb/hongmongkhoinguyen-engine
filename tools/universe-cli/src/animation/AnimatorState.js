"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimatorState = exports.AnimatorStateType = void 0;
var AnimatorStateType;
(function (AnimatorStateType) {
    AnimatorStateType["Idle"] = "idle";
    AnimatorStateType["Walk"] = "walk";
    AnimatorStateType["Run"] = "run";
    AnimatorStateType["Sprint"] = "sprint";
    AnimatorStateType["Jump"] = "jump";
    AnimatorStateType["Fall"] = "fall";
    AnimatorStateType["Land"] = "land";
    AnimatorStateType["Attack"] = "attack";
    AnimatorStateType["Hit"] = "hit";
    AnimatorStateType["Death"] = "death";
    AnimatorStateType["Custom"] = "custom";
})(AnimatorStateType || (exports.AnimatorStateType = AnimatorStateType = {}));
var AnimatorState = /** @class */ (function () {
    function AnimatorState(name, type) {
        this.name = name;
        this.type = type;
        this.motion = null;
        this.speed = 1.0;
        this.speedMultiplier = 1.0;
        this.mirror = false;
        this.cycleOffset = 0.0;
        this.footIK = true;
        this.writeDefaultValues = true;
    }
    AnimatorState.prototype.setMotion = function (clip) {
        this.motion = clip;
    };
    AnimatorState.prototype.getMotion = function () {
        return this.motion;
    };
    AnimatorState.prototype.setSpeed = function (speed) {
        this.speed = Math.max(0, speed);
    };
    AnimatorState.prototype.getSpeed = function () {
        return this.speed;
    };
    AnimatorState.prototype.setSpeedMultiplier = function (multiplier) {
        this.speedMultiplier = Math.max(0, multiplier);
    };
    AnimatorState.prototype.getSpeedMultiplier = function () {
        return this.speedMultiplier;
    };
    AnimatorState.prototype.setMirror = function (mirror) {
        this.mirror = mirror;
    };
    AnimatorState.prototype.isMirrored = function () {
        return this.mirror;
    };
    AnimatorState.prototype.setCycleOffset = function (offset) {
        this.cycleOffset = offset;
    };
    AnimatorState.prototype.getCycleOffset = function () {
        return this.cycleOffset;
    };
    AnimatorState.prototype.setFootIK = function (enabled) {
        this.footIK = enabled;
    };
    AnimatorState.prototype.hasFootIK = function () {
        return this.footIK;
    };
    AnimatorState.prototype.setWriteDefaultValues = function (write) {
        this.writeDefaultValues = write;
    };
    AnimatorState.prototype.shouldWriteDefaultValues = function () {
        return this.writeDefaultValues;
    };
    AnimatorState.prototype.getEffectiveSpeed = function () {
        return this.speed * this.speedMultiplier;
    };
    AnimatorState.prototype.clone = function () {
        var clone = new AnimatorState(this.name, this.type);
        clone.motion = this.motion ? this.motion.clone() : null;
        clone.speed = this.speed;
        clone.speedMultiplier = this.speedMultiplier;
        clone.mirror = this.mirror;
        clone.cycleOffset = this.cycleOffset;
        clone.footIK = this.footIK;
        clone.writeDefaultValues = this.writeDefaultValues;
        return clone;
    };
    return AnimatorState;
}());
exports.AnimatorState = AnimatorState;
