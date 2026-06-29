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
exports.ShaderLifecycle = void 0;
var ShaderLifecycle = /** @class */ (function () {
    function ShaderLifecycle() {
        this.state = "Created";
        this.history = ["Created"];
    }
    ShaderLifecycle.prototype.getState = function () {
        return this.state;
    };
    ShaderLifecycle.prototype.setState = function (state) {
        this.state = state;
        this.history.push(state);
    };
    ShaderLifecycle.prototype.getHistory = function () {
        return __spreadArray([], this.history, true);
    };
    ShaderLifecycle.prototype.canTransition = function (to) {
        var transitions = {
            Created: ["Loaded", "Disposed"],
            Loaded: ["Preprocessed", "Disposed"],
            Preprocessed: ["Compiled", "Disposed"],
            Compiled: ["Validated", "Disposed"],
            Validated: ["Reflected", "Disposed"],
            Reflected: ["Cached", "Disposed"],
            Cached: ["Ready", "Disposed"],
            Ready: ["Disposed"],
            Disposed: []
        };
        return transitions[this.state].includes(to);
    };
    ShaderLifecycle.prototype.transition = function (to) {
        if (this.canTransition(to)) {
            this.setState(to);
            return true;
        }
        return false;
    };
    return ShaderLifecycle;
}());
exports.ShaderLifecycle = ShaderLifecycle;
