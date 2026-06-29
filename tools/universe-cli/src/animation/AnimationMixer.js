"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationMixer = exports.BlendMode = void 0;
var AnimationPose_js_1 = require("./AnimationPose.js");
var BlendMode;
(function (BlendMode) {
    BlendMode["CrossFade"] = "cross_fade";
    BlendMode["Blend"] = "blend";
    BlendMode["LayerBlend"] = "layer_blend";
    BlendMode["AdditiveBlend"] = "additive_blend";
    BlendMode["WeightBlend"] = "weight_blend";
})(BlendMode || (exports.BlendMode = BlendMode = {}));
var AnimationMixer = /** @class */ (function () {
    function AnimationMixer(blendMode) {
        if (blendMode === void 0) { blendMode = BlendMode.CrossFade; }
        this.currentClip = null;
        this.targetClip = null;
        this.blendWeight = 0;
        this.blendDuration = 0.25;
        this.blendTime = 0;
        this.blendMode = blendMode;
    }
    AnimationMixer.prototype.setCurrentClip = function (clip) {
        this.currentClip = clip;
    };
    AnimationMixer.prototype.getCurrentClip = function () {
        return this.currentClip;
    };
    AnimationMixer.prototype.setTargetClip = function (clip) {
        this.targetClip = clip;
    };
    AnimationMixer.prototype.getTargetClip = function () {
        return this.targetClip;
    };
    AnimationMixer.prototype.setBlendWeight = function (weight) {
        this.blendWeight = Math.max(0, Math.min(1, weight));
    };
    AnimationMixer.prototype.getBlendWeight = function () {
        return this.blendWeight;
    };
    AnimationMixer.prototype.setBlendDuration = function (duration) {
        this.blendDuration = Math.max(0, duration);
    };
    AnimationMixer.prototype.getBlendDuration = function () {
        return this.blendDuration;
    };
    AnimationMixer.prototype.setBlendMode = function (mode) {
        this.blendMode = mode;
    };
    AnimationMixer.prototype.getBlendMode = function () {
        return this.blendMode;
    };
    AnimationMixer.prototype.crossFade = function (targetClip, duration) {
        this.targetClip = targetClip;
        this.blendDuration = duration;
        this.blendTime = 0;
        this.blendMode = BlendMode.CrossFade;
    };
    AnimationMixer.prototype.blend = function (clip1, clip2, weight) {
        var pose1 = new AnimationPose_js_1.AnimationPose();
        var pose2 = new AnimationPose_js_1.AnimationPose();
        return this.blendPoses(pose1, pose2, weight);
    };
    AnimationMixer.prototype.layerBlend = function (basePose, layerPose, weight) {
        return this.blendPoses(basePose, layerPose, weight);
    };
    AnimationMixer.prototype.additiveBlend = function (basePose, additivePose, weight) {
        var result = basePose.clone();
        for (var _i = 0, _a = additivePose.getBoneTransforms(); _i < _a.length; _i++) {
            var _b = _a[_i], boneName = _b[0], additiveTransform = _b[1];
            var baseTransform = basePose.getBoneTransform(boneName);
            if (baseTransform) {
                var blended = new AnimationPose_js_1.BoneTransform();
                blended.position = {
                    x: baseTransform.position.x + additiveTransform.position.x * weight,
                    y: baseTransform.position.y + additiveTransform.position.y * weight,
                    z: baseTransform.position.z + additiveTransform.position.z * weight
                };
                blended.rotation = baseTransform.rotation;
                blended.scale = baseTransform.scale;
                result.setBoneTransform(boneName, blended);
            }
        }
        return result;
    };
    AnimationMixer.prototype.update = function (deltaTime) {
        if (!this.currentClip) {
            return null;
        }
        if (this.targetClip && this.blendTime < this.blendDuration) {
            this.blendTime += deltaTime;
            this.blendWeight = Math.min(1, this.blendTime / this.blendDuration);
        }
        if (this.blendWeight >= 1 && this.targetClip) {
            this.currentClip = this.targetClip;
            this.targetClip = null;
            this.blendWeight = 0;
            this.blendTime = 0;
        }
        switch (this.blendMode) {
            case BlendMode.CrossFade:
                return this.crossFadeUpdate(deltaTime);
            case BlendMode.Blend:
                return this.blendUpdate(deltaTime);
            case BlendMode.LayerBlend:
                return this.layerBlendUpdate(deltaTime);
            case BlendMode.AdditiveBlend:
                return this.additiveBlendUpdate(deltaTime);
            case BlendMode.WeightBlend:
                return this.weightBlendUpdate(deltaTime);
            default:
                return new AnimationPose_js_1.AnimationPose();
        }
    };
    AnimationMixer.prototype.crossFadeUpdate = function (deltaTime) {
        if (!this.targetClip) {
            return new AnimationPose_js_1.AnimationPose();
        }
        var pose1 = new AnimationPose_js_1.AnimationPose();
        var pose2 = new AnimationPose_js_1.AnimationPose();
        return this.blendPoses(pose1, pose2, this.blendWeight);
    };
    AnimationMixer.prototype.blendUpdate = function (deltaTime) {
        return this.crossFadeUpdate(deltaTime);
    };
    AnimationMixer.prototype.layerBlendUpdate = function (deltaTime) {
        return this.crossFadeUpdate(deltaTime);
    };
    AnimationMixer.prototype.additiveBlendUpdate = function (deltaTime) {
        if (!this.targetClip) {
            return new AnimationPose_js_1.AnimationPose();
        }
        var pose1 = new AnimationPose_js_1.AnimationPose();
        var pose2 = new AnimationPose_js_1.AnimationPose();
        return this.additiveBlend(pose1, pose2, this.blendWeight);
    };
    AnimationMixer.prototype.weightBlendUpdate = function (deltaTime) {
        return this.crossFadeUpdate(deltaTime);
    };
    AnimationMixer.prototype.blendPoses = function (pose1, pose2, weight) {
        return pose1.blend(pose2, weight);
    };
    AnimationMixer.prototype.isBlending = function () {
        return this.targetClip !== null && this.blendTime < this.blendDuration;
    };
    AnimationMixer.prototype.getBlendProgress = function () {
        return this.blendDuration > 0 ? this.blendTime / this.blendDuration : 1;
    };
    AnimationMixer.prototype.reset = function () {
        this.targetClip = null;
        this.blendWeight = 0;
        this.blendTime = 0;
    };
    AnimationMixer.prototype.clone = function () {
        var clone = new AnimationMixer(this.blendMode);
        clone.currentClip = this.currentClip ? this.currentClip.clone() : null;
        clone.targetClip = this.targetClip ? this.targetClip.clone() : null;
        clone.blendWeight = this.blendWeight;
        clone.blendDuration = this.blendDuration;
        clone.blendTime = this.blendTime;
        return clone;
    };
    return AnimationMixer;
}());
exports.AnimationMixer = AnimationMixer;
