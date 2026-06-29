"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationContext = void 0;
var AnimationPose_js_1 = require("./AnimationPose.js");
var AnimationManager_js_1 = require("./AnimationManager.js");
var AnimationContext = /** @class */ (function () {
    function AnimationContext(name) {
        this.activeClip = null;
        this.skeleton = null;
        this.avatar = null;
        this.currentPose = null;
        this.time = 0;
        this.deltaTime = 0;
        this.name = name;
        this.manager = AnimationManager_js_1.AnimationManager.getInstance();
    }
    AnimationContext.prototype.getName = function () {
        return this.name;
    };
    AnimationContext.prototype.setActiveClip = function (clip) {
        this.activeClip = clip;
    };
    AnimationContext.prototype.getActiveClip = function () {
        return this.activeClip;
    };
    AnimationContext.prototype.setSkeleton = function (skeleton) {
        this.skeleton = skeleton;
    };
    AnimationContext.prototype.getSkeleton = function () {
        return this.skeleton;
    };
    AnimationContext.prototype.setAvatar = function (avatar) {
        this.avatar = avatar;
    };
    AnimationContext.prototype.getAvatar = function () {
        return this.avatar;
    };
    AnimationContext.prototype.setCurrentPose = function (pose) {
        this.currentPose = pose;
    };
    AnimationContext.prototype.getCurrentPose = function () {
        return this.currentPose;
    };
    AnimationContext.prototype.setTime = function (time) {
        this.time = Math.max(0, time);
    };
    AnimationContext.prototype.getTime = function () {
        return this.time;
    };
    AnimationContext.prototype.setDeltaTime = function (deltaTime) {
        this.deltaTime = Math.max(0, deltaTime);
    };
    AnimationContext.prototype.getDeltaTime = function () {
        return this.deltaTime;
    };
    AnimationContext.prototype.update = function (deltaTime) {
        this.deltaTime = deltaTime;
        this.time += deltaTime;
        if (this.activeClip && this.skeleton) {
            this.currentPose = new AnimationPose_js_1.AnimationPose();
        }
    };
    AnimationContext.prototype.reset = function () {
        this.time = 0;
        this.deltaTime = 0;
        this.currentPose = null;
    };
    AnimationContext.prototype.isValid = function () {
        return this.activeClip !== null && this.skeleton !== null;
    };
    AnimationContext.prototype.clone = function () {
        var clone = new AnimationContext(this.name);
        clone.activeClip = this.activeClip ? this.activeClip.clone() : null;
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.avatar = this.avatar ? this.avatar.clone() : null;
        clone.currentPose = this.currentPose ? this.currentPose.clone() : null;
        clone.time = this.time;
        clone.deltaTime = this.deltaTime;
        return clone;
    };
    return AnimationContext;
}());
exports.AnimationContext = AnimationContext;
