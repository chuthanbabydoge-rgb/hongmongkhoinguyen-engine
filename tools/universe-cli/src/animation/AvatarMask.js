"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.HumanBodyPart = exports.AvatarMask = void 0;
var AvatarMask = /** @class */ (function () {
    function AvatarMask(name) {
        this.boneWeights = new Map();
        this.humanBodyParts = new Map();
        this.name = name;
        this.initializeDefaultWeights();
    }
    AvatarMask.prototype.initializeDefaultWeights = function () {
        for (var _i = 0, _a = Object.values(HumanBodyPart); _i < _a.length; _i++) {
            var part = _a[_i];
            this.humanBodyParts.set(part, 1.0);
        }
    };
    AvatarMask.prototype.getName = function () {
        return this.name;
    };
    AvatarMask.prototype.setBoneWeight = function (boneName, weight) {
        this.boneWeights.set(boneName, Math.max(0, Math.min(1, weight)));
    };
    AvatarMask.prototype.getBoneWeight = function (boneName) {
        return this.boneWeights.get(boneName) || 1.0;
    };
    AvatarMask.prototype.setHumanBodyPartWeight = function (part, weight) {
        this.humanBodyParts.set(part, Math.max(0, Math.min(1, weight)));
    };
    AvatarMask.prototype.getHumanBodyPartWeight = function (part) {
        return this.humanBodyParts.get(part) || 1.0;
    };
    AvatarMask.prototype.setAllWeights = function (weight) {
        var clampedWeight = Math.max(0, Math.min(1, weight));
        for (var _i = 0, _a = Object.values(HumanBodyPart); _i < _a.length; _i++) {
            var part = _a[_i];
            this.humanBodyParts.set(part, clampedWeight);
        }
        for (var _b = 0, _c = this.boneWeights.keys(); _b < _c.length; _b++) {
            var bone = _c[_b];
            this.boneWeights.set(bone, clampedWeight);
        }
    };
    AvatarMask.prototype.getBoneWeights = function () {
        return new Map(this.boneWeights);
    };
    AvatarMask.prototype.getHumanBodyPartWeights = function () {
        return new Map(this.humanBodyParts);
    };
    AvatarMask.prototype.clone = function () {
        var clone = new AvatarMask(this.name);
        clone.boneWeights = new Map(this.boneWeights);
        clone.humanBodyParts = new Map(this.humanBodyParts);
        return clone;
    };
    return AvatarMask;
}());
exports.AvatarMask = AvatarMask;
var HumanBodyPart;
(function (HumanBodyPart) {
    HumanBodyPart["Root"] = "root";
    HumanBodyPart["Hips"] = "hips";
    HumanBodyPart["LeftLeg"] = "left_leg";
    HumanBodyPart["RightLeg"] = "right_leg";
    HumanBodyPart["LeftArm"] = "left_arm";
    HumanBodyPart["RightArm"] = "right_arm";
    HumanBodyPart["Head"] = "head";
    HumanBodyPart["LeftFoot"] = "left_foot";
    HumanBodyPart["RightFoot"] = "right_foot";
    HumanBodyPart["LeftHand"] = "left_hand";
    HumanBodyPart["RightHand"] = "right_hand";
    HumanBodyPart["Spine"] = "spine";
    HumanBodyPart["Chest"] = "chest";
    HumanBodyPart["UpperChest"] = "upper_chest";
    HumanBodyPart["Neck"] = "neck";
    HumanBodyPart["LeftShoulder"] = "left_shoulder";
    HumanBodyPart["RightShoulder"] = "right_shoulder";
    HumanBodyPart["LeftUpLeg"] = "left_up_leg";
    HumanBodyPart["RightUpLeg"] = "right_up_leg";
    HumanBodyPart["LeftLowerLeg"] = "left_lower_leg";
    HumanBodyPart["RightLowerLeg"] = "right_lower_leg";
    HumanBodyPart["LeftUpperArm"] = "left_upper_arm";
    HumanBodyPart["RightUpperArm"] = "right_upper_arm";
    HumanBodyPart["LeftLowerArm"] = "left_lower_arm";
    HumanBodyPart["RightLowerArm"] = "right_lower_arm";
})(HumanBodyPart || (exports.HumanBodyPart = HumanBodyPart = {}));
