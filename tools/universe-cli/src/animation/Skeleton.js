"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Skeleton = void 0;
var BoneHierarchy_js_1 = require("./BoneHierarchy.js");
var Skeleton = /** @class */ (function () {
    function Skeleton(name) {
        this.bones = new Map();
        this.avatar = null;
        this.bindPose = new Map();
        this.name = name;
        this.hierarchy = new BoneHierarchy_js_1.BoneHierarchy();
    }
    Skeleton.prototype.getName = function () {
        return this.name;
    };
    Skeleton.prototype.addBone = function (bone) {
        this.bones.set(bone.name, bone);
        this.hierarchy.addBone(bone.name, bone.parentName);
    };
    Skeleton.prototype.removeBone = function (boneName) {
        this.bones.delete(boneName);
        this.hierarchy.removeBone(boneName);
    };
    Skeleton.prototype.getBone = function (boneName) {
        return this.bones.get(boneName);
    };
    Skeleton.prototype.getBones = function () {
        return Array.from(this.bones.values());
    };
    Skeleton.prototype.getBoneCount = function () {
        return this.bones.size;
    };
    Skeleton.prototype.setHierarchy = function (hierarchy) {
        this.hierarchy = hierarchy;
    };
    Skeleton.prototype.getHierarchy = function () {
        return this.hierarchy;
    };
    Skeleton.prototype.setAvatar = function (avatar) {
        this.avatar = avatar;
    };
    Skeleton.prototype.getAvatar = function () {
        return this.avatar;
    };
    Skeleton.prototype.setBindPose = function (boneName, transform) {
        this.bindPose.set(boneName, transform);
    };
    Skeleton.prototype.getBindPose = function (boneName) {
        return this.bindPose.get(boneName);
    };
    Skeleton.prototype.getBindPoses = function () {
        return new Map(this.bindPose);
    };
    Skeleton.prototype.getBoneIndex = function (boneName) {
        var bones = Array.from(this.bones.keys());
        return bones.indexOf(boneName);
    };
    Skeleton.prototype.getBoneName = function (index) {
        var bones = Array.from(this.bones.keys());
        return bones[index];
    };
    Skeleton.prototype.clone = function () {
        var clone = new Skeleton(this.name);
        for (var _i = 0, _a = this.bones.values(); _i < _a.length; _i++) {
            var bone = _a[_i];
            clone.addBone(bone.clone());
        }
        clone.hierarchy = this.hierarchy.clone();
        clone.avatar = this.avatar ? this.avatar.clone() : null;
        clone.bindPose = new Map(this.bindPose);
        return clone;
    };
    return Skeleton;
}());
exports.Skeleton = Skeleton;
