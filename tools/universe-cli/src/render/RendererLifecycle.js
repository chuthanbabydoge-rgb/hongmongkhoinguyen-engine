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
exports.RendererLifecycle = void 0;
var RendererLifecycle = /** @class */ (function () {
    function RendererLifecycle() {
        this.state = "Created";
        this.history = ["Created"];
    }
    RendererLifecycle.prototype.getState = function () {
        return this.state;
    };
    RendererLifecycle.prototype.setState = function (state) {
        this.state = state;
        this.history.push(state);
    };
    RendererLifecycle.prototype.getHistory = function () {
        return __spreadArray([], this.history, true);
    };
    RendererLifecycle.prototype.canTransition = function (to) {
        var transitions = {
            Created: ["Initialized", "Disposed"],
            Initialized: ["Running", "Paused", "Disposed"],
            Running: ["Paused", "Stopped", "Disposed"],
            Paused: ["Running", "Stopped", "Disposed"],
            Stopped: ["Running", "Disposed"],
            Disposed: [],
            Validated: ["Running", "Paused", "Stopped", "Disposed"]
        };
        return transitions[this.state].includes(to);
    };
    RendererLifecycle.prototype.transition = function (to) {
        if (this.canTransition(to)) {
            this.setState(to);
            return true;
        }
        return false;
    };
    return RendererLifecycle;
}());
exports.RendererLifecycle = RendererLifecycle;
