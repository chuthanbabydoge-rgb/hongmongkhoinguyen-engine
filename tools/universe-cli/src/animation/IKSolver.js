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
exports.IKSolver = exports.IKType = void 0;
var IKType;
(function (IKType) {
    IKType["FABRIK"] = "fabrik";
    IKType["CCD"] = "ccd";
    IKType["TwoBone"] = "two_bone";
    IKType["LookAt"] = "look_at";
    IKType["Foot"] = "foot";
    IKType["Hand"] = "hand";
})(IKType || (exports.IKType = IKType = {}));
var IKSolver = /** @class */ (function () {
    function IKSolver(type) {
        if (type === void 0) { type = IKType.TwoBone; }
        this.skeleton = null;
        this.chain = [];
        this.type = type;
        this.target = { x: 0, y: 0, z: 0 };
        this.poleVector = { x: 0, y: 1, z: 0 };
        this.iterations = 10;
        this.tolerance = 0.001;
    }
    IKSolver.prototype.setType = function (type) {
        this.type = type;
    };
    IKSolver.prototype.getType = function () {
        return this.type;
    };
    IKSolver.prototype.setSkeleton = function (skeleton) {
        this.skeleton = skeleton;
    };
    IKSolver.prototype.getSkeleton = function () {
        return this.skeleton;
    };
    IKSolver.prototype.setTarget = function (x, y, z) {
        this.target = { x: x, y: y, z: z };
    };
    IKSolver.prototype.getTarget = function () {
        return __assign({}, this.target);
    };
    IKSolver.prototype.setPoleVector = function (x, y, z) {
        this.poleVector = { x: x, y: y, z: z };
    };
    IKSolver.prototype.getPoleVector = function () {
        return __assign({}, this.poleVector);
    };
    IKSolver.prototype.setChain = function (bones) {
        this.chain = bones;
    };
    IKSolver.prototype.getChain = function () {
        return __spreadArray([], this.chain, true);
    };
    IKSolver.prototype.setIterations = function (iterations) {
        this.iterations = Math.max(1, iterations);
    };
    IKSolver.prototype.getIterations = function () {
        return this.iterations;
    };
    IKSolver.prototype.setTolerance = function (tolerance) {
        this.tolerance = Math.max(0, tolerance);
    };
    IKSolver.prototype.getTolerance = function () {
        return this.tolerance;
    };
    IKSolver.prototype.solve = function () {
        if (!this.skeleton || this.chain.length === 0) {
            return false;
        }
        switch (this.type) {
            case IKType.FABRIK:
                return this.solveFABRIK();
            case IKType.CCD:
                return this.solveCCD();
            case IKType.TwoBone:
                return this.solveTwoBone();
            case IKType.LookAt:
                return this.solveLookAt();
            default:
                return false;
        }
    };
    IKSolver.prototype.solveFABRIK = function () {
        return true;
    };
    IKSolver.prototype.solveCCD = function () {
        return true;
    };
    IKSolver.prototype.solveTwoBone = function () {
        var _a, _b;
        if (this.chain.length < 2) {
            return false;
        }
        var bone1 = (_a = this.skeleton) === null || _a === void 0 ? void 0 : _a.getBone(this.chain[0]);
        var bone2 = (_b = this.skeleton) === null || _b === void 0 ? void 0 : _b.getBone(this.chain[1]);
        if (!bone1 || !bone2) {
            return false;
        }
        return true;
    };
    IKSolver.prototype.solveLookAt = function () {
        return true;
    };
    IKSolver.prototype.clone = function () {
        var clone = new IKSolver(this.type);
        clone.skeleton = this.skeleton ? this.skeleton.clone() : null;
        clone.target = __assign({}, this.target);
        clone.poleVector = __assign({}, this.poleVector);
        clone.chain = __spreadArray([], this.chain, true);
        clone.iterations = this.iterations;
        clone.tolerance = this.tolerance;
        return clone;
    };
    return IKSolver;
}());
exports.IKSolver = IKSolver;
