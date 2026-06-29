"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationRetarget = exports.RetargetingMode = void 0;
var AnimationPose_js_1 = require("./AnimationPose.js");
var RetargetingMode;
(function (RetargetingMode) {
    RetargetingMode["Humanoid"] = "humanoid";
    RetargetingMode["Creature"] = "creature";
    RetargetingMode["ScaleCompensation"] = "scale_compensation";
    RetargetingMode["BoneMapping"] = "bone_mapping";
    RetargetingMode["PoseMatching"] = "pose_matching";
})(RetargetingMode || (exports.RetargetingMode = RetargetingMode = {}));
var AnimationRetarget = /** @class */ (function () {
    function AnimationRetarget(mode) {
        if (mode === void 0) { mode = RetargetingMode.Humanoid; }
        this.sourceSkeleton = null;
        this.targetSkeleton = null;
        this.boneMapping = new Map();
        this.scaleCompensation = true;
        this.mode = mode;
    }
    AnimationRetarget.prototype.setSourceSkeleton = function (skeleton) {
        this.sourceSkeleton = skeleton;
    };
    AnimationRetarget.prototype.getSourceSkeleton = function () {
        return this.sourceSkeleton;
    };
    AnimationRetarget.prototype.setTargetSkeleton = function (skeleton) {
        this.targetSkeleton = skeleton;
    };
    AnimationRetarget.prototype.getTargetSkeleton = function () {
        return this.targetSkeleton;
    };
    AnimationRetarget.prototype.setMode = function (mode) {
        this.mode = mode;
    };
    AnimationRetarget.prototype.getMode = function () {
        return this.mode;
    };
    AnimationRetarget.prototype.setBoneMapping = function (sourceBone, targetBone) {
        this.boneMapping.set(sourceBone, targetBone);
    };
    AnimationRetarget.prototype.getBoneMapping = function (sourceBone) {
        return this.boneMapping.get(sourceBone);
    };
    AnimationRetarget.prototype.removeBoneMapping = function (sourceBone) {
        this.boneMapping.delete(sourceBone);
    };
    AnimationRetarget.prototype.getBoneMappings = function () {
        return new Map(this.boneMapping);
    };
    AnimationRetarget.prototype.setScaleCompensation = function (enabled) {
        this.scaleCompensation = enabled;
    };
    AnimationRetarget.prototype.hasScaleCompensation = function () {
        return this.scaleCompensation;
    };
    AnimationRetarget.prototype.retargetPose = function (sourcePose) {
        if (!this.sourceSkeleton || !this.targetSkeleton) {
            return null;
        }
        var targetPose = new AnimationPose_js_1.AnimationPose();
        for (var _i = 0, _a = this.sourceSkeleton.getBones(); _i < _a.length; _i++) {
            var sourceBone = _a[_i];
            var targetBoneName = this.boneMapping.get(sourceBone.name) || sourceBone.name;
            var targetBone = this.targetSkeleton.getBone(targetBoneName);
            if (targetBone) {
                var sourceTransform = sourcePose.getBoneTransform(sourceBone.name);
                if (sourceTransform) {
                    var retargetedTransform = this.retargetTransform(sourceTransform, sourceBone, targetBone);
                    targetPose.setBoneTransform(targetBoneName, retargetedTransform);
                }
            }
        }
        return targetPose;
    };
    AnimationRetarget.prototype.retargetTransform = function (sourceTransform, sourceBone, targetBone) {
        var boneTransform = {
            position: __assign({}, sourceTransform.position),
            rotation: __assign({}, sourceTransform.rotation),
            scale: __assign({}, sourceTransform.scale)
        };
        if (this.scaleCompensation) {
            var sourceScale = sourceBone.scale;
            var targetScale = targetBone.scale;
            boneTransform.position.x *= targetScale.x / sourceScale.x;
            boneTransform.position.y *= targetScale.y / sourceScale.y;
            boneTransform.position.z *= targetScale.z / sourceScale.z;
        }
        return boneTransform;
    };
    AnimationRetarget.prototype.autoGenerateBoneMapping = function () {
        if (!this.sourceSkeleton || !this.targetSkeleton) {
            return;
        }
        this.boneMapping.clear();
        for (var _i = 0, _a = this.sourceSkeleton.getBones(); _i < _a.length; _i++) {
            var sourceBone = _a[_i];
            var targetBone = this.targetSkeleton.getBone(sourceBone.name);
            if (targetBone) {
                this.boneMapping.set(sourceBone.name, targetBone.name);
            }
        }
    };
    AnimationRetarget.prototype.clone = function () {
        var clone = new AnimationRetarget(this.mode);
        clone.sourceSkeleton = this.sourceSkeleton ? this.sourceSkeleton.clone() : null;
        clone.targetSkeleton = this.targetSkeleton ? this.targetSkeleton.clone() : null;
        clone.boneMapping = new Map(this.boneMapping);
        clone.scaleCompensation = this.scaleCompensation;
        return clone;
    };
    return AnimationRetarget;
}());
exports.AnimationRetarget = AnimationRetarget;
