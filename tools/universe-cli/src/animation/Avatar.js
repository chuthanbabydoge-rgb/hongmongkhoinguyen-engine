"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Avatar = exports.AvatarType = void 0;
var AvatarType;
(function (AvatarType) {
    AvatarType["Humanoid"] = "humanoid";
    AvatarType["Creature"] = "creature";
    AvatarType["Vehicle"] = "vehicle";
    AvatarType["Custom"] = "custom";
})(AvatarType || (exports.AvatarType = AvatarType = {}));
var Avatar = /** @class */ (function () {
    function Avatar(name, type) {
        if (type === void 0) { type = AvatarType.Humanoid; }
        this.skeleton = null;
        this.boneMapping = new Map();
        this.scaleCompensation = true;
        this.name = name;
        this.type = type;
    }
    Avatar.prototype.getName = function () {
        return this.name;
    };
    Avatar.prototype.getType = function () {
        return this.type;
    };
    Avatar.prototype.setSkeleton = function (skeleton) {
        this.skeleton = skeleton;
    };
    Avatar.prototype.getSkeleton = function () {
        return this.skeleton;
    };
    Avatar.prototype.setBoneMapping = function (sourceBone, targetBone) {
        this.boneMapping.set(sourceBone, targetBone);
    };
    Avatar.prototype.getBoneMapping = function (sourceBone) {
        return this.boneMapping.get(sourceBone);
    };
    Avatar.prototype.removeBoneMapping = function (sourceBone) {
        this.boneMapping.delete(sourceBone);
    };
    Avatar.prototype.getBoneMappings = function () {
        return new Map(this.boneMapping);
    };
    Avatar.prototype.setScaleCompensation = function (enabled) {
        this.scaleCompensation = enabled;
    };
    Avatar.prototype.hasScaleCompensation = function () {
        return this.scaleCompensation;
    };
    Avatar.prototype.clone = function () {
        var clone = new Avatar(this.name, this.type);
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.boneMapping = new Map(this.boneMapping);
        clone.scaleCompensation = this.scaleCompensation;
        return clone;
    };
    return Avatar;
}());
exports.Avatar = Avatar;
