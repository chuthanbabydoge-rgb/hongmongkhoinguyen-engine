"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LayerType = exports.LayerBlendingMode = exports.AnimationLayer = void 0;
var AnimationLayer = /** @class */ (function () {
    function AnimationLayer(name, weight) {
        this.states = new Map();
        this.defaultState = null;
        this.name = name;
        this.weight = weight;
        this.mask = null;
        this.blendingMode = LayerBlendingMode.Override;
    }
    AnimationLayer.prototype.setWeight = function (weight) {
        this.weight = Math.max(0, Math.min(1, weight));
    };
    AnimationLayer.prototype.getWeight = function () {
        return this.weight;
    };
    AnimationLayer.prototype.setMask = function (mask) {
        this.mask = mask;
    };
    AnimationLayer.prototype.getMask = function () {
        return this.mask;
    };
    AnimationLayer.prototype.setBlendingMode = function (mode) {
        this.blendingMode = mode;
    };
    AnimationLayer.prototype.getBlendingMode = function () {
        return this.blendingMode;
    };
    AnimationLayer.prototype.addState = function (state) {
        this.states.set(state.name, state);
        if (this.defaultState === null) {
            this.defaultState = state.name;
        }
    };
    AnimationLayer.prototype.getState = function (name) {
        return this.states.get(name);
    };
    AnimationLayer.prototype.removeState = function (name) {
        this.states.delete(name);
        if (this.defaultState === name) {
            this.defaultState = this.states.size > 0 ? Array.from(this.states.keys())[0] : null;
        }
    };
    AnimationLayer.prototype.getStates = function () {
        return Array.from(this.states.values());
    };
    AnimationLayer.prototype.setDefaultState = function (state) {
        if (this.states.has(state)) {
            this.defaultState = state;
        }
    };
    AnimationLayer.prototype.getDefaultState = function () {
        return this.defaultState;
    };
    AnimationLayer.prototype.clone = function () {
        var clone = new AnimationLayer(this.name, this.weight);
        clone.mask = this.mask ? this.mask.clone() : null;
        clone.blendingMode = this.blendingMode;
        for (var _i = 0, _a = this.states.values(); _i < _a.length; _i++) {
            var state = _a[_i];
            clone.addState(state.clone());
        }
        clone.defaultState = this.defaultState;
        return clone;
    };
    return AnimationLayer;
}());
exports.AnimationLayer = AnimationLayer;
var LayerBlendingMode;
(function (LayerBlendingMode) {
    LayerBlendingMode["Override"] = "override";
    LayerBlendingMode["Additive"] = "additive";
})(LayerBlendingMode || (exports.LayerBlendingMode = LayerBlendingMode = {}));
var LayerType;
(function (LayerType) {
    LayerType["Base"] = "base";
    LayerType["UpperBody"] = "upper_body";
    LayerType["LowerBody"] = "lower_body";
    LayerType["Face"] = "face";
    LayerType["Hands"] = "hands";
    LayerType["Weapon"] = "weapon";
    LayerType["Additive"] = "additive";
    LayerType["Override"] = "override";
})(LayerType || (exports.LayerType = LayerType = {}));
