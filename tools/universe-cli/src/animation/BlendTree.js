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
exports.BlendTree = exports.BlendType = void 0;
var AnimatorState_js_1 = require("./AnimatorState.js");
var BlendType;
(function (BlendType) {
    BlendType["OneDimensional"] = "1d";
    BlendType["TwoDimensional"] = "2d";
    BlendType["Directional"] = "directional";
    BlendType["FreeformCartesian"] = "freeform_cartesian";
    BlendType["FreeformDirectional"] = "freeform_directional";
    BlendType["Nested"] = "nested";
})(BlendType || (exports.BlendType = BlendType = {}));
var BlendTree = /** @class */ (function () {
    function BlendTree(name, type) {
        if (type === void 0) { type = BlendType.OneDimensional; }
        this.children = [];
        this.name = name;
        this.type = type;
        this.blendParameter = "Blend";
        this.blendParameterY = "BlendY";
        this.children = [];
        this.minThreshold = 0;
        this.maxThreshold = 1;
    }
    BlendTree.prototype.setName = function (name) {
        this.name = name;
    };
    BlendTree.prototype.getName = function () {
        return this.name;
    };
    BlendTree.prototype.setType = function (type) {
        this.type = type;
    };
    BlendTree.prototype.getType = function () {
        return this.type;
    };
    BlendTree.prototype.setBlendParameter = function (parameter) {
        this.blendParameter = parameter;
    };
    BlendTree.prototype.getBlendParameter = function () {
        return this.blendParameter;
    };
    BlendTree.prototype.setBlendParameterY = function (parameter) {
        this.blendParameterY = parameter;
    };
    BlendTree.prototype.getBlendParameterY = function () {
        return this.blendParameterY;
    };
    BlendTree.prototype.addChild = function (child) {
        this.children.push(child);
        this.updateThresholds();
    };
    BlendTree.prototype.removeChild = function (index) {
        if (index >= 0 && index < this.children.length) {
            this.children.splice(index, 1);
            this.updateThresholds();
        }
    };
    BlendTree.prototype.getChildren = function () {
        return __spreadArray([], this.children, true);
    };
    BlendTree.prototype.setMinThreshold = function (min) {
        this.minThreshold = min;
    };
    BlendTree.prototype.getMinThreshold = function () {
        return this.minThreshold;
    };
    BlendTree.prototype.setMaxThreshold = function (max) {
        this.maxThreshold = max;
    };
    BlendTree.prototype.getMaxThreshold = function () {
        return this.maxThreshold;
    };
    BlendTree.prototype.updateThresholds = function () {
        if (this.children.length === 0) {
            this.minThreshold = 0;
            this.maxThreshold = 1;
            return;
        }
        var thresholds = this.children.map(function (c) { return c.threshold; });
        this.minThreshold = Math.min.apply(Math, thresholds);
        this.maxThreshold = Math.max.apply(Math, thresholds);
    };
    BlendTree.prototype.evaluate = function (blendValue, blendValueY) {
        if (blendValueY === void 0) { blendValueY = 0; }
        if (this.children.length === 0) {
            return null;
        }
        if (this.children.length === 1) {
            return this.children[0].motion;
        }
        switch (this.type) {
            case BlendType.OneDimensional:
                return this.evaluate1D(blendValue);
            case BlendType.TwoDimensional:
                return this.evaluate2D(blendValue, blendValueY);
            case BlendType.Directional:
                return this.evaluateDirectional(blendValue);
            case BlendType.FreeformCartesian:
                return this.evaluateFreeformCartesian(blendValue, blendValueY);
            case BlendType.FreeformDirectional:
                return this.evaluateFreeformDirectional(blendValue, blendValueY);
            case BlendType.Nested:
                return this.evaluateNested(blendValue);
            default:
                return this.children[0].motion;
        }
    };
    BlendTree.prototype.evaluate1D = function (blendValue) {
        var sorted = __spreadArray([], this.children, true).sort(function (a, b) { return a.threshold - b.threshold; });
        for (var i = 0; i < sorted.length - 1; i++) {
            var lower = sorted[i];
            var upper = sorted[i + 1];
            if (blendValue >= lower.threshold && blendValue <= upper.threshold) {
                var t = (blendValue - lower.threshold) / (upper.threshold - lower.threshold);
                return this.blendStates(lower.motion, upper.motion, t);
            }
        }
        return blendValue < sorted[0].threshold
            ? sorted[0].motion
            : sorted[sorted.length - 1].motion;
    };
    BlendTree.prototype.evaluate2D = function (x, y) {
        var closest = null;
        var closestDist = Infinity;
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var dx = x - child.threshold;
            var dy = y - (child.thresholdY || 0);
            var dist = Math.sqrt(dx * dx + dy * dy);
            if (dist < closestDist) {
                closestDist = dist;
                closest = child;
            }
        }
        return (closest === null || closest === void 0 ? void 0 : closest.motion) || null;
    };
    BlendTree.prototype.evaluateDirectional = function (angle) {
        var normalizedAngle = ((angle % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
        var closest = null;
        var closestDist = Infinity;
        for (var _i = 0, _a = this.children; _i < _a.length; _i++) {
            var child = _a[_i];
            var diff = Math.abs(normalizedAngle - child.threshold);
            var dist = Math.min(diff, 2 * Math.PI - diff);
            if (dist < closestDist) {
                closestDist = dist;
                closest = child;
            }
        }
        return (closest === null || closest === void 0 ? void 0 : closest.motion) || null;
    };
    BlendTree.prototype.evaluateFreeformCartesian = function (x, y) {
        return this.evaluate2D(x, y);
    };
    BlendTree.prototype.evaluateFreeformDirectional = function (x, y) {
        var angle = Math.atan2(y, x);
        return this.evaluateDirectional(angle);
    };
    BlendTree.prototype.evaluateNested = function (blendValue) {
        return this.evaluate1D(blendValue);
    };
    BlendTree.prototype.blendStates = function (state1, state2, t) {
        if (!state1)
            return state2;
        if (!state2)
            return state1;
        var blended = new AnimatorState_js_1.AnimatorState("blended", state1.type);
        blended.setMotion(state2.motion);
        blended.setSpeed(state1.getSpeed() * (1 - t) + state2.getSpeed() * t);
        return blended;
    };
    BlendTree.prototype.clone = function () {
        var clone = new BlendTree(this.name, this.type);
        clone.blendParameter = this.blendParameter;
        clone.blendParameterY = this.blendParameterY;
        clone.minThreshold = this.minThreshold;
        clone.maxThreshold = this.maxThreshold;
        clone.children = this.children.map(function (c) { return c.clone(); });
        return clone;
    };
    return BlendTree;
}());
exports.BlendTree = BlendTree;
