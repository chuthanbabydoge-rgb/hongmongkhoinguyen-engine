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
exports.MotionExtractor = exports.RootMotion = void 0;
var RootMotion = /** @class */ (function () {
    function RootMotion() {
        this.positionDelta = { x: 0, y: 0, z: 0 };
        this.rotationDelta = { x: 0, y: 0, z: 0, w: 1 };
        this.velocity = { x: 0, y: 0, z: 0 };
        this.angularVelocity = 0;
        this.applyOnY = true;
    }
    RootMotion.prototype.setPositionDelta = function (x, y, z) {
        this.positionDelta = { x: x, y: y, z: z };
    };
    RootMotion.prototype.getPositionDelta = function () {
        return __assign({}, this.positionDelta);
    };
    RootMotion.prototype.setRotationDelta = function (x, y, z, w) {
        this.rotationDelta = { x: x, y: y, z: z, w: w };
    };
    RootMotion.prototype.getRotationDelta = function () {
        return __assign({}, this.rotationDelta);
    };
    RootMotion.prototype.setVelocity = function (x, y, z) {
        this.velocity = { x: x, y: y, z: z };
    };
    RootMotion.prototype.getVelocity = function () {
        return __assign({}, this.velocity);
    };
    RootMotion.prototype.setAngularVelocity = function (angularVelocity) {
        this.angularVelocity = angularVelocity;
    };
    RootMotion.prototype.getAngularVelocity = function () {
        return this.angularVelocity;
    };
    RootMotion.prototype.setApplyOnY = function (apply) {
        this.applyOnY = apply;
    };
    RootMotion.prototype.shouldApplyOnY = function () {
        return this.applyOnY;
    };
    RootMotion.prototype.applyToPosition = function (currentPosition, deltaTime) {
        var velocityScale = this.applyOnY ? 1 : 0;
        return {
            x: currentPosition.x + this.velocity.x * deltaTime,
            y: currentPosition.y + this.velocity.y * deltaTime * velocityScale,
            z: currentPosition.z + this.velocity.z * deltaTime
        };
    };
    RootMotion.prototype.applyToRotation = function (currentRotation, deltaTime) {
        var angle = this.angularVelocity * deltaTime;
        var axis = { x: 0, y: 1, z: 0 };
        var rotationQ = {
            x: axis.x * Math.sin(angle / 2),
            y: axis.y * Math.sin(angle / 2),
            z: axis.z * Math.sin(angle / 2),
            w: Math.cos(angle / 2)
        };
        return this.multiplyQuaternions(rotationQ, currentRotation);
    };
    RootMotion.prototype.multiplyQuaternions = function (q1, q2) {
        return {
            x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
            y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
            z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
            w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
        };
    };
    RootMotion.prototype.clone = function () {
        var clone = new RootMotion();
        clone.positionDelta = __assign({}, this.positionDelta);
        clone.rotationDelta = __assign({}, this.rotationDelta);
        clone.velocity = __assign({}, this.velocity);
        clone.angularVelocity = this.angularVelocity;
        clone.applyOnY = this.applyOnY;
        return clone;
    };
    return RootMotion;
}());
exports.RootMotion = RootMotion;
var MotionExtractor = /** @class */ (function () {
    function MotionExtractor(clip) {
        if (clip === void 0) { clip = null; }
        this.clip = null;
        this.rootBoneName = "Root";
        this.clip = clip;
    }
    MotionExtractor.prototype.setClip = function (clip) {
        this.clip = clip;
    };
    MotionExtractor.prototype.getClip = function () {
        return this.clip;
    };
    MotionExtractor.prototype.setRootBoneName = function (name) {
        this.rootBoneName = name;
    };
    MotionExtractor.prototype.getRootBoneName = function () {
        return this.rootBoneName;
    };
    MotionExtractor.prototype.extractRootMotion = function (time, deltaTime) {
        var rootMotion = new RootMotion();
        if (!this.clip) {
            return rootMotion;
        }
        var positionAtStart = this.samplePosition(time);
        var positionAtEnd = this.samplePosition(time + deltaTime);
        var rotationAtStart = this.sampleRotation(time);
        var rotationAtEnd = this.sampleRotation(time + deltaTime);
        var positionDelta = {
            x: positionAtEnd.x - positionAtStart.x,
            y: positionAtEnd.y - positionAtStart.y,
            z: positionAtEnd.z - positionAtStart.z
        };
        rootMotion.setPositionDelta(positionDelta.x, positionDelta.y, positionDelta.z);
        rootMotion.setVelocity(positionDelta.x / deltaTime, positionDelta.y / deltaTime, positionDelta.z / deltaTime);
        var rotationDelta = this.quaternionDifference(rotationAtStart, rotationAtEnd);
        rootMotion.setRotationDelta(rotationDelta.x, rotationDelta.y, rotationDelta.z, rotationDelta.w);
        rootMotion.setAngularVelocity(this.quaternionToAngle(rotationDelta) / deltaTime);
        return rootMotion;
    };
    MotionExtractor.prototype.samplePosition = function (time) {
        if (!this.clip) {
            return { x: 0, y: 0, z: 0 };
        }
        var curve = this.clip.getCurve(this.rootBoneName + "_position");
        if (!curve) {
            return { x: 0, y: 0, z: 0 };
        }
        var value = curve.evaluate(time);
        if (typeof value === "number") {
            return { x: value, y: 0, z: 0 };
        }
        return value;
    };
    MotionExtractor.prototype.sampleRotation = function (time) {
        if (!this.clip) {
            return { x: 0, y: 0, z: 0, w: 1 };
        }
        var curve = this.clip.getCurve(this.rootBoneName + "_rotation");
        if (!curve) {
            return { x: 0, y: 0, z: 0, w: 1 };
        }
        var value = curve.evaluate(time);
        if (typeof value === "number") {
            return { x: 0, y: 0, z: 0, w: 1 };
        }
        return value;
    };
    MotionExtractor.prototype.quaternionDifference = function (q1, q2) {
        var q1Inverse = {
            x: -q1.x,
            y: -q1.y,
            z: -q1.z,
            w: q1.w
        };
        return this.multiplyQuaternions(q2, q1Inverse);
    };
    MotionExtractor.prototype.quaternionToAngle = function (q) {
        return 2 * Math.acos(Math.max(-1, Math.min(1, q.w)));
    };
    MotionExtractor.prototype.multiplyQuaternions = function (q1, q2) {
        return {
            x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
            y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
            z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
            w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
        };
    };
    MotionExtractor.prototype.clone = function () {
        var clone = new MotionExtractor(this.clip ? this.clip.clone() : null);
        clone.rootBoneName = this.rootBoneName;
        return clone;
    };
    return MotionExtractor;
}());
exports.MotionExtractor = MotionExtractor;
