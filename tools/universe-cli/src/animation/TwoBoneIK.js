"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.TwoBoneIK = void 0;
var IKSolver_js_1 = require("./IKSolver.js");
var TwoBoneIK = /** @class */ (function (_super) {
    __extends(TwoBoneIK, _super);
    function TwoBoneIK() {
        var _this = _super.call(this, IKSolver_js_1.IKType.TwoBone) || this;
        _this.targetRotation = { x: 0, y: 0, z: 0, w: 1 };
        _this.hint = { x: 0, y: 0, z: 0 };
        _this.maintainTargetRotation = false;
        return _this;
    }
    TwoBoneIK.prototype.setTargetRotation = function (x, y, z, w) {
        this.targetRotation = { x: x, y: y, z: z, w: w };
    };
    TwoBoneIK.prototype.getTargetRotation = function () {
        return __assign({}, this.targetRotation);
    };
    TwoBoneIK.prototype.setHint = function (x, y, z) {
        this.hint = { x: x, y: y, z: z };
    };
    TwoBoneIK.prototype.getHint = function () {
        return __assign({}, this.hint);
    };
    TwoBoneIK.prototype.setMaintainTargetRotation = function (maintain) {
        this.maintainTargetRotation = maintain;
    };
    TwoBoneIK.prototype.shouldMaintainTargetRotation = function () {
        return this.maintainTargetRotation;
    };
    TwoBoneIK.prototype.solve = function () {
        if (!this.skeleton || this.chain.length < 3) {
            return false;
        }
        var rootBone = this.skeleton.getBone(this.chain[0]);
        var midBone = this.skeleton.getBone(this.chain[1]);
        var tipBone = this.skeleton.getBone(this.chain[2]);
        if (!rootBone || !midBone || !tipBone) {
            return false;
        }
        var upperArmLength = this.distance(rootBone.position, midBone.position);
        var lowerArmLength = this.distance(midBone.position, tipBone.position);
        var targetDistance = this.distance(rootBone.position, this.target);
        if (targetDistance > upperArmLength + lowerArmLength) {
            this.stretchToTarget(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
        }
        else if (targetDistance < Math.abs(upperArmLength - lowerArmLength)) {
            this.foldToTarget(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
        }
        else {
            this.solveTriangle(rootBone, midBone, tipBone, upperArmLength, lowerArmLength);
        }
        if (this.maintainTargetRotation) {
            tipBone.rotation = __assign({}, this.targetRotation);
        }
        return true;
    };
    TwoBoneIK.prototype.stretchToTarget = function (root, mid, tip, upperLen, lowerLen) {
        var direction = this.normalize(this.subtract(this.target, root.position));
        mid.position = this.add(root.position, this.scale(direction, upperLen));
        tip.position = this.add(mid.position, this.scale(direction, lowerLen));
    };
    TwoBoneIK.prototype.foldToTarget = function (root, mid, tip, upperLen, lowerLen) {
        var direction = this.normalize(this.subtract(this.target, root.position));
        var totalLen = upperLen + lowerLen;
        var foldLen = Math.abs(upperLen - lowerLen);
        mid.position = this.add(root.position, this.scale(direction, foldLen));
        tip.position = this.add(mid.position, this.scale(direction, totalLen - foldLen));
    };
    TwoBoneIK.prototype.solveTriangle = function (root, mid, tip, upperLen, lowerLen) {
        var targetDistance = this.distance(root.position, this.target);
        var cosAngle = (upperLen * upperLen + targetDistance * targetDistance - lowerLen * lowerLen) / (2 * upperLen * targetDistance);
        var clampedCos = Math.max(-1, Math.min(1, cosAngle));
        var angle = Math.acos(clampedCos);
        var toTarget = this.normalize(this.subtract(this.target, root.position));
        var toHint = this.normalize(this.subtract(this.hint, root.position));
        var cross = this.crossProduct(toTarget, toHint);
        var crossNorm = this.normalize(cross);
        var rotationAxis = this.crossProduct(toTarget, crossNorm);
        var rotationAngle = angle * Math.sign(this.dotProduct(cross, rotationAxis));
        mid.position = this.add(root.position, this.scale(this.rotateVector(toTarget, rotationAxis, rotationAngle), upperLen));
        var toTip = this.normalize(this.subtract(this.target, mid.position));
        tip.position = this.add(mid.position, this.scale(toTip, lowerLen));
    };
    TwoBoneIK.prototype.distance = function (v1, v2) {
        var dx = v2.x - v1.x;
        var dy = v2.y - v1.y;
        var dz = v2.z - v1.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    TwoBoneIK.prototype.subtract = function (v1, v2) {
        return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
    };
    TwoBoneIK.prototype.add = function (v1, v2) {
        return { x: v1.x + v2.x, y: v1.y + v2.y, z: v1.z + v2.z };
    };
    TwoBoneIK.prototype.scale = function (v, scalar) {
        return { x: v.x * scalar, y: v.y * scalar, z: v.z * scalar };
    };
    TwoBoneIK.prototype.normalize = function (v) {
        var length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
        if (length === 0) {
            return { x: 0, y: 0, z: 0 };
        }
        return { x: v.x / length, y: v.y / length, z: v.z / length };
    };
    TwoBoneIK.prototype.crossProduct = function (v1, v2) {
        return {
            x: v1.y * v2.z - v1.z * v2.y,
            y: v1.z * v2.x - v1.x * v2.z,
            z: v1.x * v2.y - v1.y * v2.x
        };
    };
    TwoBoneIK.prototype.dotProduct = function (v1, v2) {
        return v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
    };
    TwoBoneIK.prototype.rotateVector = function (v, axis, angle) {
        var cos = Math.cos(angle);
        var sin = Math.sin(angle);
        var dot = this.dotProduct(v, axis);
        var cross = this.crossProduct(axis, v);
        return {
            x: v.x * cos + cross.x * sin + axis.x * dot * (1 - cos),
            y: v.y * cos + cross.y * sin + axis.y * dot * (1 - cos),
            z: v.z * cos + cross.z * sin + axis.z * dot * (1 - cos)
        };
    };
    TwoBoneIK.prototype.clone = function () {
        var clone = new TwoBoneIK();
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.target = __assign({}, this.target);
        clone.poleVector = __assign({}, this.poleVector);
        clone.chain = __spreadArray([], this.chain, true);
        clone.iterations = this.iterations;
        clone.tolerance = this.tolerance;
        clone.targetRotation = __assign({}, this.targetRotation);
        clone.hint = __assign({}, this.hint);
        clone.maintainTargetRotation = this.maintainTargetRotation;
        return clone;
    };
    return TwoBoneIK;
}(IKSolver_js_1.IKSolver));
exports.TwoBoneIK = TwoBoneIK;
