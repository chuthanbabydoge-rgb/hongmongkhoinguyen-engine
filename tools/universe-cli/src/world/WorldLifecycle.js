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
exports.WorldLifecycleManager = void 0;
var WorldLifecycleManager = /** @class */ (function () {
    function WorldLifecycleManager() {
        this.state = "Created";
        this.history = ["Created"];
    }
    WorldLifecycleManager.prototype.getState = function () {
        return this.state;
    };
    WorldLifecycleManager.prototype.setState = function (state) {
        this.state = state;
        this.history.push(state);
    };
    WorldLifecycleManager.prototype.getHistory = function () {
        return __spreadArray([], this.history, true);
    };
    WorldLifecycleManager.prototype.canTransition = function (to) {
        var transitions = {
            Created: ["Loaded", "Disposed"],
            Loaded: ["Validated", "Disposed"],
            Validated: ["Opened", "Disposed"],
            Opened: ["Running", "Closed", "Disposed"],
            Running: ["Paused", "Streaming", "Closed", "Disposed"],
            Paused: ["Running", "Closed", "Disposed"],
            Streaming: ["Running", "Closed", "Disposed"],
            Saved: ["Opened", "Closed", "Disposed"],
            Closed: ["Disposed"],
            Disposed: []
        };
        return transitions[this.state].includes(to);
    };
    WorldLifecycleManager.prototype.transition = function (to) {
        if (this.canTransition(to)) {
            this.setState(to);
            return true;
        }
        return false;
    };
    return WorldLifecycleManager;
}());
exports.WorldLifecycleManager = WorldLifecycleManager;
