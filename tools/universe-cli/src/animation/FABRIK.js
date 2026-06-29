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
exports.FABRIK = void 0;
var IKSolver_js_1 = require("./IKSolver.js");
var FABRIK = /** @class */ (function (_super) {
    __extends(FABRIK, _super);
    function FABRIK() {
        var _this = _super.call(this, IKSolver_js_1.IKType.FABRIK) || this;
        _this.chainLengths = [];
        _this.totalLength = 0;
        return _this;
    }
    FABRIK.prototype.setChain = function (bones) {
        _super.prototype.setChain.call(this, bones);
        this.calculateChainLengths();
    };
    FABRIK.prototype.calculateChainLengths = function () {
        this.chainLengths = [];
        this.totalLength = 0;
        if (!this.skeleton) {
            return;
        }
        for (var i = 0; i < this.chain.length - 1; i++) {
            var bone1 = this.skeleton.getBone(this.chain[i]);
            var bone2 = this.skeleton.getBone(this.chain[i + 1]);
            if (bone1 && bone2) {
                var length_1 = this.distance(bone1.position, bone2.position);
                this.chainLengths.push(length_1);
                this.totalLength += length_1;
            }
        }
    };
    FABRIK.prototype.distance = function (v1, v2) {
        var dx = v2.x - v1.x;
        var dy = v2.y - v1.y;
        var dz = v2.z - v1.z;
        return Math.sqrt(dx * dx + dy * dy + dz * dz);
    };
    FABRIK.prototype.solve = function () {
        if (!this.skeleton || this.chain.length < 2) {
            return false;
        }
        var rootBone = this.skeleton.getBone(this.chain[0]);
        var tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
        if (!rootBone || !tipBone) {
            return false;
        }
        var targetDistance = this.distance(rootBone.position, this.target);
        if (targetDistance > this.totalLength) {
            this.stretchChain();
        }
        else {
            this.iterateChain();
        }
        return true;
    };
    FABRIK.prototype.stretchChain = function () {
        if (!this.skeleton) {
            return;
        }
        var rootBone = this.skeleton.getBone(this.chain[0]);
        if (!rootBone) {
            return;
        }
        var direction = this.normalize(this.subtract(this.target, rootBone.position));
        var currentPos = __assign({}, rootBone.position);
        for (var i = 0; i < this.chain.length; i++) {
            var bone = this.skeleton.getBone(this.chain[i]);
            if (bone) {
                bone.position = __assign({}, currentPos);
                if (i < this.chainLengths.length) {
                    currentPos = this.add(currentPos, this.scale(direction, this.chainLengths[i]));
                }
            }
        }
    };
    FABRIK.prototype.iterateChain = function () {
        for (var iteration = 0; iteration < this.getIterations(); iteration++) {
            this.backwardReach();
            this.forwardReach();
            if (this.checkConvergence()) {
                break;
            }
        }
    };
    FABRIK.prototype.backwardReach = function () {
        if (!this.skeleton) {
            return;
        }
        var tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
        if (!tipBone) {
            return;
        }
        tipBone.position = __assign({}, this.target);
        for (var i = this.chain.length - 2; i >= 0; i--) {
            var bone = this.skeleton.getBone(this.chain[i]);
            var nextBone = this.skeleton.getBone(this.chain[i + 1]);
            if (bone && nextBone) {
                var direction = this.normalize(this.subtract(bone.position, nextBone.position));
                bone.position = this.add(nextBone.position, this.scale(direction, this.chainLengths[i]));
            }
        }
    };
    FABRIK.prototype.forwardReach = function () {
        if (!this.skeleton) {
            return;
        }
        var rootBone = this.skeleton.getBone(this.chain[0]);
        if (!rootBone) {
            return;
        }
        for (var i = 0; i < this.chain.length - 1; i++) {
            var bone = this.skeleton.getBone(this.chain[i]);
            var nextBone = this.skeleton.getBone(this.chain[i + 1]);
            if (bone && nextBone) {
                var direction = this.normalize(this.subtract(nextBone.position, bone.position));
                nextBone.position = this.add(bone.position, this.scale(direction, this.chainLengths[i]));
            }
        }
    };
    FABRIK.prototype.checkConvergence = function () {
        if (!this.skeleton) {
            return true;
        }
        var tipBone = this.skeleton.getBone(this.chain[this.chain.length - 1]);
        if (!tipBone) {
            return true;
        }
        return this.distance(tipBone.position, this.target) < this.getTolerance();
    };
    FABRIK.prototype.subtract = function (v1, v2) {
        return { x: v1.x - v2.x, y: v1.y - v2.y, z: v1.z - v2.z };
    };
    FABRIK.prototype.add = function (v1, v2) {
        return { x: v1.x + v2.x, y: v1.y + v2.y, z: v1.z + v2.z };
    };
    FABRIK.prototype.scale = function (v, scalar) {
        return { x: v.x * scalar, y: v.y * scalar, z: v.z * scalar };
    };
    FABRIK.prototype.normalize = function (v) {
        var length = Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
        if (length === 0) {
            return { x: 0, y: 0, z: 0 };
        }
        return { x: v.x / length, y: v.y / length, z: v.z / length };
    };
    FABRIK.prototype.clone = function () {
        var clone = new FABRIK();
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.target = __assign({}, this.target);
        clone.poleVector = __assign({}, this.poleVector);
        clone.chain = __spreadArray([], this.chain, true);
        clone.iterations = this.iterations;
        clone.tolerance = this.tolerance;
        clone.chainLengths = __spreadArray([], this.chainLengths, true);
        clone.totalLength = this.totalLength;
        return clone;
    };
    return FABRIK;
}(IKSolver_js_1.IKSolver));
exports.FABRIK = FABRIK;
