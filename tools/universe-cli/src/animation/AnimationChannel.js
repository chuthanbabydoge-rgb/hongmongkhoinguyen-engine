"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationChannel = void 0;
var AnimationChannel = /** @class */ (function () {
    function AnimationChannel(name, curve) {
        this.name = name;
        this.curve = curve;
        this.weight = 1.0;
        this.additive = false;
    }
    AnimationChannel.prototype.getName = function () {
        return this.name;
    };
    AnimationChannel.prototype.getCurve = function () {
        return this.curve;
    };
    AnimationChannel.prototype.setCurve = function (curve) {
        this.curve = curve;
    };
    AnimationChannel.prototype.setWeight = function (weight) {
        this.weight = Math.max(0, Math.min(1, weight));
    };
    AnimationChannel.prototype.getWeight = function () {
        return this.weight;
    };
    AnimationChannel.prototype.setAdditive = function (additive) {
        this.additive = additive;
    };
    AnimationChannel.prototype.isAdditive = function () {
        return this.additive;
    };
    AnimationChannel.prototype.evaluate = function (time) {
        var value = this.curve.evaluate(time);
        return this.additive ? value * this.weight : value;
    };
    AnimationChannel.prototype.clone = function () {
        var clone = new AnimationChannel(this.name, this.curve.clone());
        clone.weight = this.weight;
        clone.additive = this.additive;
        return clone;
    };
    return AnimationChannel;
}());
exports.AnimationChannel = AnimationChannel;
