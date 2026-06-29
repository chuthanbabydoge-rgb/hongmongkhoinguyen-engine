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
exports.AnimationValidator = exports.ValidationSeverity = void 0;
var ValidationSeverity;
(function (ValidationSeverity) {
    ValidationSeverity["Error"] = "error";
    ValidationSeverity["Warning"] = "warning";
    ValidationSeverity["Info"] = "info";
})(ValidationSeverity || (exports.ValidationSeverity = ValidationSeverity = {}));
var AnimationValidator = /** @class */ (function () {
    function AnimationValidator() {
        this.errors = [];
    }
    AnimationValidator.prototype.validateClip = function (clip) {
        this.errors = [];
        if (clip.duration <= 0) {
            this.addError("Animation duration must be positive", ValidationSeverity.Error);
        }
        if (clip.getFrameRate() <= 0) {
            this.addError("Frame rate must be positive", ValidationSeverity.Error);
        }
        var curves = clip.getCurves();
        if (curves.size === 0) {
            this.addError("Animation clip has no curves", ValidationSeverity.Warning);
        }
        for (var _i = 0, curves_1 = curves; _i < curves_1.length; _i++) {
            var _a = curves_1[_i], property = _a[0], curve = _a[1];
            this.validateCurve(curve, property);
        }
        return this.createResult();
    };
    AnimationValidator.prototype.validateCurve = function (curve, property) {
        this.errors = [];
        var keyframes = curve.getKeyframes();
        if (keyframes.length === 0) {
            this.addError("Curve '".concat(property, "' has no keyframes"), ValidationSeverity.Error);
        }
        if (keyframes.length === 1) {
            this.addError("Curve '".concat(property, "' has only one keyframe"), ValidationSeverity.Warning);
        }
        for (var i = 0; i < keyframes.length - 1; i++) {
            if (keyframes[i].time > keyframes[i + 1].time) {
                this.addError("Curve '".concat(property, "' has out-of-order keyframes"), ValidationSeverity.Error);
            }
        }
        return this.createResult();
    };
    AnimationValidator.prototype.validateSkeleton = function (skeleton) {
        this.errors = [];
        if (skeleton.getBoneCount() === 0) {
            this.addError("Skeleton has no bones", ValidationSeverity.Error);
        }
        var bones = skeleton.getBones();
        for (var _i = 0, bones_1 = bones; _i < bones_1.length; _i++) {
            var bone = bones_1[_i];
            if (!bone.name || bone.name.trim() === "") {
                this.addError("Skeleton has bone with empty name", ValidationSeverity.Error);
            }
        }
        return this.createResult();
    };
    AnimationValidator.prototype.validateAvatar = function (avatar) {
        this.errors = [];
        if (!avatar.getName() || avatar.getName().trim() === "") {
            this.addError("Avatar has empty name", ValidationSeverity.Error);
        }
        if (!avatar.getSkeleton()) {
            this.addError("Avatar has no skeleton", ValidationSeverity.Error);
        }
        return this.createResult();
    };
    AnimationValidator.prototype.validatePose = function (pose, skeleton) {
        this.errors = [];
        var boneTransforms = pose.getBoneTransforms();
        if (boneTransforms.size === 0) {
            this.addError("Pose has no bone transforms", ValidationSeverity.Warning);
        }
        for (var _i = 0, _a = boneTransforms.keys(); _i < _a.length; _i++) {
            var boneName = _a[_i];
            if (!skeleton.getBone(boneName)) {
                this.addError("Pose contains transform for unknown bone: ".concat(boneName), ValidationSeverity.Warning);
            }
        }
        return this.createResult();
    };
    AnimationValidator.prototype.addError = function (message, severity) {
        this.errors.push({
            message: message,
            severity: severity,
            timestamp: Date.now()
        });
    };
    AnimationValidator.prototype.createResult = function () {
        return {
            isValid: this.errors.filter(function (e) { return e.severity === ValidationSeverity.Error; }).length === 0,
            errors: __spreadArray([], this.errors, true)
        };
    };
    AnimationValidator.prototype.clearErrors = function () {
        this.errors = [];
    };
    return AnimationValidator;
}());
exports.AnimationValidator = AnimationValidator;
