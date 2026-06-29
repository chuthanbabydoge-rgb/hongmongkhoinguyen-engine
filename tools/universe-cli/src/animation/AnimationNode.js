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
exports.AnimationNode = exports.AnimationNodeType = void 0;
var AnimationNodeType;
(function (AnimationNodeType) {
    AnimationNodeType["State"] = "state";
    AnimationNodeType["Blend"] = "blend";
    AnimationNodeType["Layer"] = "layer";
    AnimationNodeType["IK"] = "ik";
    AnimationNodeType["Output"] = "output";
    AnimationNodeType["Transition"] = "transition";
    AnimationNodeType["Custom"] = "custom";
})(AnimationNodeType || (exports.AnimationNodeType = AnimationNodeType = {}));
var AnimationNode = /** @class */ (function () {
    function AnimationNode(id, name, type) {
        this.inputs = [];
        this.outputs = [];
        this.state = null;
        this.blendTree = null;
        this.id = id;
        this.name = name;
        this.type = type;
        this.position = { x: 0, y: 0 };
    }
    AnimationNode.prototype.setPosition = function (x, y) {
        this.position = { x: x, y: y };
    };
    AnimationNode.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    AnimationNode.prototype.addInput = function (node) {
        if (!this.inputs.includes(node)) {
            this.inputs.push(node);
            node.outputs.push(this);
        }
    };
    AnimationNode.prototype.removeInput = function (node) {
        var index = this.inputs.indexOf(node);
        if (index !== -1) {
            this.inputs.splice(index, 1);
            var outputIndex = node.outputs.indexOf(this);
            if (outputIndex !== -1) {
                node.outputs.splice(outputIndex, 1);
            }
        }
    };
    AnimationNode.prototype.getInputs = function () {
        return __spreadArray([], this.inputs, true);
    };
    AnimationNode.prototype.getOutputs = function () {
        return __spreadArray([], this.outputs, true);
    };
    AnimationNode.prototype.setState = function (state) {
        this.state = state;
    };
    AnimationNode.prototype.getState = function () {
        return this.state;
    };
    AnimationNode.prototype.setBlendTree = function (tree) {
        this.blendTree = tree;
    };
    AnimationNode.prototype.getBlendTree = function () {
        return this.blendTree;
    };
    AnimationNode.prototype.evaluate = function (deltaTime) {
        switch (this.type) {
            case AnimationNodeType.State:
                return this.state ? this.state : null;
            case AnimationNodeType.Blend:
                return this.blendTree ? this.blendTree.evaluate(deltaTime) : null;
            case AnimationNodeType.Output:
                return this.evaluateOutput();
            default:
                return null;
        }
    };
    AnimationNode.prototype.evaluateOutput = function () {
        if (this.inputs.length === 0) {
            return null;
        }
        return this.inputs[0].evaluate(0);
    };
    AnimationNode.prototype.clone = function () {
        var clone = new AnimationNode(this.id, this.name, this.type);
        clone.position = __assign({}, this.position);
        clone.state = this.state ? this.state.clone() : null;
        clone.blendTree = this.blendTree ? this.blendTree.clone() : null;
        return clone;
    };
    return AnimationNode;
}());
exports.AnimationNode = AnimationNode;
