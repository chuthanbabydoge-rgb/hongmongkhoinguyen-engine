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
exports.UtilityAI = void 0;
var UtilityAI = /** @class */ (function () {
    function UtilityAI() {
        this.actions = [];
        this.enabled = true;
    }
    UtilityAI.prototype.addAction = function (action) {
        this.actions.push(action);
    };
    UtilityAI.prototype.removeAction = function (action) {
        var index = this.actions.indexOf(action);
        if (index > -1) {
            this.actions.splice(index, 1);
        }
    };
    UtilityAI.prototype.getActions = function () {
        return __spreadArray([], this.actions, true);
    };
    UtilityAI.prototype.evaluate = function (agent) {
        if (!this.enabled) {
            return null;
        }
        var bestAction = null;
        var bestScore = -Infinity;
        for (var _i = 0, _a = this.actions; _i < _a.length; _i++) {
            var action = _a[_i];
            var score = action.calculateScore(agent);
            if (score > bestScore) {
                bestScore = score;
                bestAction = action;
            }
        }
        return bestAction;
    };
    UtilityAI.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    UtilityAI.prototype.isEnabled = function () {
        return this.enabled;
    };
    UtilityAI.prototype.clone = function () {
        var clone = new UtilityAI();
        clone.actions = this.actions.map(function (a) { return a.clone(); });
        clone.enabled = this.enabled;
        return clone;
    };
    return UtilityAI;
}());
exports.UtilityAI = UtilityAI;
