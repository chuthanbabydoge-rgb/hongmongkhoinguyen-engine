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
exports.EntityLifecycleManager = void 0;
var EntityLifecycleManager = /** @class */ (function () {
    function EntityLifecycleManager() {
        this.state = "Created";
        this.history = ["Created"];
    }
    EntityLifecycleManager.prototype.getState = function () {
        return this.state;
    };
    EntityLifecycleManager.prototype.setState = function (state) {
        this.state = state;
        this.history.push(state);
    };
    EntityLifecycleManager.prototype.getHistory = function () {
        return __spreadArray([], this.history, true);
    };
    EntityLifecycleManager.prototype.canTransition = function (to) {
        var transitions = {
            Created: ["Loaded", "Disposed"],
            Loaded: ["Validated", "Disposed"],
            Validated: ["Active", "Disposed"],
            Active: ["Inactive", "Destroyed", "Disposed", "Saved"],
            Inactive: ["Active", "Destroyed", "Disposed", "Saved"],
            Destroyed: ["Disposed"],
            Disposed: [],
            Saved: ["Active", "Inactive", "Destroyed", "Disposed"]
        };
        return transitions[this.state].includes(to);
    };
    EntityLifecycleManager.prototype.transition = function (to) {
        if (this.canTransition(to)) {
            this.setState(to);
            return true;
        }
        return false;
    };
    return EntityLifecycleManager;
}());
exports.EntityLifecycleManager = EntityLifecycleManager;
