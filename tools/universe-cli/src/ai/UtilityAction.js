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
exports.UtilityAction = void 0;
var UtilityAction = /** @class */ (function () {
    function UtilityAction(id, name, callback) {
        this.id = id;
        this.name = name;
        this.considerations = [];
        this.callback = callback;
        this.enabled = true;
    }
    UtilityAction.prototype.addConsideration = function (consideration) {
        this.considerations.push(consideration);
    };
    UtilityAction.prototype.removeConsideration = function (consideration) {
        var index = this.considerations.indexOf(consideration);
        if (index > -1) {
            this.considerations.splice(index, 1);
        }
    };
    UtilityAction.prototype.getConsiderations = function () {
        return __spreadArray([], this.considerations, true);
    };
    UtilityAction.prototype.calculateScore = function (agent) {
        if (!this.enabled || this.considerations.length === 0) {
            return 0;
        }
        var totalScore = 1;
        for (var _i = 0, _a = this.considerations; _i < _a.length; _i++) {
            var consideration = _a[_i];
            totalScore *= consideration.evaluate(agent);
        }
        return totalScore;
    };
    UtilityAction.prototype.execute = function (agent) {
        if (this.enabled) {
            this.callback(agent);
        }
    };
    UtilityAction.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    UtilityAction.prototype.isEnabled = function () {
        return this.enabled;
    };
    UtilityAction.prototype.clone = function () {
        var clone = new UtilityAction(this.id, this.name, this.callback);
        clone.considerations = this.considerations.map(function (c) { return c.clone(); });
        clone.enabled = this.enabled;
        return clone;
    };
    return UtilityAction;
}());
exports.UtilityAction = UtilityAction;
