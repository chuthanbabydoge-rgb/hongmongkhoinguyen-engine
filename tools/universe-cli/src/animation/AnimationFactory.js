"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationFactory = void 0;
var Animation_js_1 = require("./Animation.js");
var AnimationClip_js_1 = require("./AnimationClip.js");
var AnimationCurve_js_1 = require("./AnimationCurve.js");
var AnimationTrack_js_1 = require("./AnimationTrack.js");
var Animator_js_1 = require("./Animator.js");
var AnimatorController_js_1 = require("./AnimatorController.js");
var AnimatorState_js_1 = require("./AnimatorState.js");
var Skeleton_js_1 = require("./Skeleton.js");
var Avatar_js_1 = require("./Avatar.js");
var AnimationPose_js_1 = require("./AnimationPose.js");
var AnimationFactory = /** @class */ (function () {
    function AnimationFactory() {
    }
    AnimationFactory.createAnimation = function (id, name, duration) {
        return new Animation_js_1.Animation(id, name, Animation_js_1.AnimationType.Clip, duration);
    };
    AnimationFactory.createAnimationClip = function (id, name, duration, frameRate) {
        if (frameRate === void 0) { frameRate = 30; }
        return new AnimationClip_js_1.AnimationClip(id, name, duration, frameRate, "loop");
    };
    AnimationFactory.createAnimationCurve = function () {
        return new AnimationCurve_js_1.AnimationCurve();
    };
    AnimationFactory.createAnimationTrack = function (name, path, type) {
        return new AnimationTrack_js_1.AnimationTrack(name, path, type);
    };
    AnimationFactory.createAnimator = function () {
        return new Animator_js_1.Animator(new AnimatorController_js_1.AnimatorController());
    };
    AnimationFactory.createAnimatorController = function () {
        return new AnimatorController_js_1.AnimatorController();
    };
    AnimationFactory.createAnimatorState = function (name) {
        return new AnimatorState_js_1.AnimatorState(name, AnimatorState_js_1.AnimatorStateType.Idle);
    };
    AnimationFactory.createSkeleton = function (name) {
        return new Skeleton_js_1.Skeleton(name);
    };
    AnimationFactory.createAvatar = function (type) {
        return new Avatar_js_1.Avatar(type);
    };
    AnimationFactory.createAnimationPose = function () {
        return new AnimationPose_js_1.AnimationPose();
    };
    AnimationFactory.createDefaultAnimationClip = function (name) {
        var clip = new AnimationClip_js_1.AnimationClip("default_" + name, name, 1, 30, "loop");
        return clip;
    };
    AnimationFactory.createDefaultSkeleton = function () {
        return new Skeleton_js_1.Skeleton("DefaultSkeleton");
    };
    AnimationFactory.createDefaultAvatar = function () {
        return new Avatar_js_1.Avatar(Avatar_js_1.AvatarType.Humanoid);
    };
    return AnimationFactory;
}());
exports.AnimationFactory = AnimationFactory;
