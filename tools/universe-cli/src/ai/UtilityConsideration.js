"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UtilityConsideration = void 0;
var UtilityConsideration = /** @class */ (function () {
    function UtilityConsideration(id, name, callback, curve) {
        this.id = id;
        this.name = name;
        this.curve = curve;
        this.callback = callback;
        this.enabled = true;
    }
    UtilityConsideration.prototype.evaluate = function (agent) {
        if (!this.enabled) {
            return 0;
        }
        var value = this.callback(agent);
        return this.curve.evaluate(value);
    };
    UtilityConsideration.prototype.setCurve = function (curve) {
        this.curve = curve;
    };
    UtilityConsideration.prototype.getCurve = function () {
        return this.curve;
    };
    UtilityConsideration.prototype.setCallback = function (callback) {
        this.callback = callback;
    };
    UtilityConsideration.prototype.getCallback = function () {
        return this.callback;
    };
    UtilityConsideration.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    UtilityConsideration.prototype.isEnabled = function () {
        return this.enabled;
    };
    UtilityConsideration.prototype.clone = function () {
        var clone = new UtilityConsideration(this.id, this.name, this.callback, this.curve.clone());
        clone.enabled = this.enabled;
        return clone;
    };
    return UtilityConsideration;
}());
exports.UtilityConsideration = UtilityConsideration;
