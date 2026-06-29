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
exports.BlendNode = void 0;
var BlendNode = /** @class */ (function () {
    function BlendNode(motion, threshold) {
        if (motion === void 0) { motion = null; }
        if (threshold === void 0) { threshold = 0; }
        this.motion = motion;
        this.threshold = threshold;
        this.thresholdY = 0;
        this.position = { x: 0, y: 0 };
        this.blendTree = null;
    }
    BlendNode.prototype.setMotion = function (motion) {
        this.motion = motion;
    };
    BlendNode.prototype.getMotion = function () {
        return this.motion;
    };
    BlendNode.prototype.setThreshold = function (threshold) {
        this.threshold = threshold;
    };
    BlendNode.prototype.getThreshold = function () {
        return this.threshold;
    };
    BlendNode.prototype.setThresholdY = function (threshold) {
        this.thresholdY = threshold;
    };
    BlendNode.prototype.getThresholdY = function () {
        return this.thresholdY;
    };
    BlendNode.prototype.setPosition = function (x, y) {
        this.position = { x: x, y: y };
    };
    BlendNode.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    BlendNode.prototype.setBlendTree = function (tree) {
        this.blendTree = tree;
    };
    BlendNode.prototype.getBlendTree = function () {
        return this.blendTree;
    };
    BlendNode.prototype.clone = function () {
        var clone = new BlendNode(this.motion ? this.motion.clone() : null, this.threshold);
        clone.thresholdY = this.thresholdY;
        clone.position = __assign({}, this.position);
        clone.blendTree = this.blendTree ? this.blendTree.clone() : null;
        return clone;
    };
    return BlendNode;
}());
exports.BlendNode = BlendNode;
