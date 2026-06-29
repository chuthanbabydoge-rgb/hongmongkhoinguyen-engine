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
exports.CCD = void 0;
var IKSolver_js_1 = require("./IKSolver.js");
var CCD = /** @class */ (function (_super) {
    __extends(CCD, _super);
    function CCD() {
        return _super.call(this, IKSolver_js_1.IKType.CCD) || this;
    }
    CCD.prototype.solve = function () {
        if (!this.skeleton || this.chain.length < 2) {
            return false;
        }
        for (var iteration = 0; iteration < this.getIterations(); iteration++) {
            for (var i = this.chain.length - 2; i >= 0; i--) {
                this.solveJoint(i);
            }
            if (this.checkConvergence()) {
                break;
            }
        }
        return true;
    };
    CCD.prototype.solveJoint = function (jointIndex) {
        if (!this.skeleton) {
            return;
        }
        var jointBone = this.skeleton.getBone(this.chain[jointIndex]);
        var tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
        if (!jointBone || !tipBone) {
            return;
        }
        var jointToTip = this.subtract(tipBone.position, jointBone.position);
        var jointToTarget = this.subtract(this.target, jointBone.position);
        var currentAngle = this.angleBetween(jointToTip, jointToTarget);
        if (currentAngle > this.getTolerance()) {
            var rotationAxis = this.crossProduct(jointToTip, jointToTarget);
            var normalizedAxis = this.normalize(rotationAxis);
            jointBone.rotation = this.rotateQuaternion(jointBone.rotation, normalizedAxis, currentAngle);
        }
    };
    CCD.prototype.angleBetween = function (v1, v2) {
        var dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
        var mag1 = Math.sqrt(v1.x * v1.x + v1.y * v1.y + v1.z * v1.z);
        var mag2 = Math.sqrt(v2.x * v2.x + v2.y * v2.y + v2.z * v2.z);
        if (mag1 === 0 || mag2 === 0) {
            return 0;
        }
        var cosAngle = Math.max(-1, Math.min(1, dot / (mag1 * mag2)));
        return Math.acos(cosAngle);
    };
    CCD.prototype.crossProduct = function (v1, v2) {
        return {
            x: v1.y * v2.z - v1.z * v2.y,
            y: v1.z * v2.x - v1.x * v2.z,
            z: v1.x * v2.y - v1.y * v2.x
        };
    };
    CCD.prototype.normalize = function (v) {
        var length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
        if (length === 0) {
            return { x: 0, y: 0, z: 0 };
        }
        return { x: v.x / length, y: v.y / length, z: v.z / length };
    };
    CCD.prototype.rotateQuaternion = function (q, axis, angle) {
        var halfAngle = angle / 2;
        var sinHalf = Math.sin(halfAngle);
        var rotationQ = {
            x: axis.x * sinHalf,
            y: axis.y * sinHalf,
            z: axis.z * sinHalf,
            w: Math.cos(halfAngle)
        };
        return this.multiplyQuaternions(rotationQ, q);
    };
    CCD.prototype.multiplyQuaternions = function (q1, q2) {
        return {
            x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
            y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
            z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
            w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z
        };
    };
    CCD.prototype.checkConvergence = function () {
        if (!this.skeleton) {
            return true;
        }
        var tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
        if (!tipBone) {
            return true;
        }
        var distance = Math.sqrt(Math.pow(this.target.x - tipBone.position.x, 2) +
            Math.pow(this.target.y - tipBone.position.y, 2) +
            Math.pow(this.target.z - tipBone.position.z, 2));
        return distance < this.getTolerance();
    };
    CCD.prototype.subtract = function (v1, v2) {
        return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
    };
    CCD.prototype.clone = function () {
        var clone = new CCD();
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.target = __assign({}, this.target);
        clone.poleVector = __assign({}, this.poleVector);
        clone.chain = __spreadArray([], this.chain, true);
        clone.iterations = this.iterations;
        clone.tolerance = this.tolerance;
        return clone;
    };
    return CCD;
}(IKSolver_js_1.IKSolver));
exports.CCD = CCD;
