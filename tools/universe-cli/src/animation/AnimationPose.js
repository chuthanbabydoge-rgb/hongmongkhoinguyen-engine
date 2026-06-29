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
exports.BoneTransform = exports.AnimationPose = void 0;
var AnimationPose = /** @class */ (function () {
    function AnimationPose() {
        this.boneTransforms = new Map();
        this.rootTransform = new BoneTransform();
        this.timestamp = 0;
    }
    AnimationPose.prototype.setBoneTransform = function (boneName, transform) {
        if (typeof transform === "number") {
            var boneTransform = new BoneTransform();
            boneTransform.position = { x: 0, y: 0, z: 0 };
            boneTransform.rotation = { x: 0, y: 0, z: 0, w: 1 };
            boneTransform.scale = { x: 1, y: 1, z: 1 };
            this.boneTransforms.set(boneName, boneTransform);
        }
        else {
            this.boneTransforms.set(boneName, transform);
        }
    };
    AnimationPose.prototype.getBoneTransform = function (boneName) {
        return this.boneTransforms.get(boneName);
    };
    AnimationPose.prototype.removeBoneTransform = function (boneName) {
        this.boneTransforms.delete(boneName);
    };
    AnimationPose.prototype.getBoneTransforms = function () {
        return new Map(this.boneTransforms);
    };
    AnimationPose.prototype.setRootTransform = function (transform) {
        this.rootTransform = transform;
    };
    AnimationPose.prototype.getRootTransform = function () {
        return this.rootTransform;
    };
    AnimationPose.prototype.setTimestamp = function (time) {
        this.timestamp = time;
    };
    AnimationPose.prototype.getTimestamp = function () {
        return this.timestamp;
    };
    AnimationPose.prototype.blend = function (other, weight) {
        var result = new AnimationPose();
        for (var _i = 0, _a = this.boneTransforms; _i < _a.length; _i++) {
            var _b = _a[_i], boneName = _b[0], transform = _b[1];
            var otherTransform = other.getBoneTransform(boneName);
            if (otherTransform) {
                result.setBoneTransform(boneName, this.blendTransforms(transform, otherTransform, weight));
            }
            else {
                result.setBoneTransform(boneName, transform.clone());
            }
        }
        for (var _c = 0, _d = other.boneTransforms; _c < _d.length; _c++) {
            var _e = _d[_c], boneName = _e[0], transform = _e[1];
            if (!this.boneTransforms.has(boneName)) {
                result.setBoneTransform(boneName, transform.clone());
            }
        }
        result.setRootTransform(this.blendTransforms(this.rootTransform, other.rootTransform, weight));
        return result;
    };
    AnimationPose.prototype.blendTransforms = function (t1, t2, weight) {
        var result = new BoneTransform();
        result.position = this.lerpVector3(t1.position, t2.position, weight);
        result.rotation = this.slerpQuaternion(t1.rotation, t2.rotation, weight);
        result.scale = this.lerpVector3(t1.scale, t2.scale, weight);
        return result;
    };
    AnimationPose.prototype.lerpVector3 = function (v1, v2, t) {
        return {
            x: v1.x + (v2.x - v1.x) * t,
            y: v1.y + (v2.y - v1.y) * t,
            z: v1.z + (v2.z - v1.z) * t
        };
    };
    AnimationPose.prototype.slerpQuaternion = function (q1, q2, t) {
        var dot = q1.x * q2.x + q1.y * q2.y + q1.z * q2.z + q1.w * q2.w;
        if (dot < 0) {
            q2 = { x: -q2.x, y: -q2.y, z: -q2.z, w: -q2.w };
        }
        var angle = Math.acos(Math.min(1, Math.abs(dot)));
        if (angle < 0.001) {
            return q1;
        }
        var sinAngle = Math.sin(angle);
        var t1 = Math.sin((1 - t) * angle) / sinAngle;
        var t2 = Math.sin(t * angle) / sinAngle;
        return {
            x: q1.x * t1 + q2.x * t2,
            y: q1.y * t1 + q2.y * t2,
            z: q1.z * t1 + q2.z * t2,
            w: q1.w * t1 + q2.w * t2
        };
    };
    AnimationPose.prototype.clone = function () {
        var clone = new AnimationPose();
        for (var _i = 0, _a = this.boneTransforms; _i < _a.length; _i++) {
            var _b = _a[_i], boneName = _b[0], transform = _b[1];
            clone.setBoneTransform(boneName, transform.clone());
        }
        clone.setRootTransform(this.rootTransform.clone());
        clone.setTimestamp(this.timestamp);
        return clone;
    };
    return AnimationPose;
}());
exports.AnimationPose = AnimationPose;
var BoneTransform = /** @class */ (function () {
    function BoneTransform() {
        this.position = { x: 0, y: 0, z: 0 };
        this.rotation = { x: 0, y: 0, z: 0, w: 1 };
        this.scale = { x: 1, y: 1, z: 1 };
    }
    BoneTransform.prototype.clone = function () {
        var clone = new BoneTransform();
        clone.position = __assign({}, this.position);
        clone.rotation = __assign({}, this.rotation);
        clone.scale = __assign({}, this.scale);
        return clone;
    };
    return BoneTransform;
}());
exports.BoneTransform = BoneTransform;
