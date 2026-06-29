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
exports.TextureLifecycle = void 0;
var TextureLifecycle = /** @class */ (function () {
    function TextureLifecycle() {
        this.state = "Created";
        this.history = ["Created"];
    }
    TextureLifecycle.prototype.getState = function () {
        return this.state;
    };
    TextureLifecycle.prototype.setState = function (state) {
        this.state = state;
        this.history.push(state);
    };
    TextureLifecycle.prototype.getHistory = function () {
        return __spreadArray([], this.history, true);
    };
    TextureLifecycle.prototype.canTransition = function (to) {
        var transitions = {
            Created: ["Imported", "Disposed"],
            Imported: ["Validated", "Disposed"],
            Validated: ["Loaded", "Disposed"],
            Loaded: ["Ready", "Streaming", "Disposed"],
            Ready: ["Streaming", "Unloaded", "Disposed"],
            Streaming: ["Ready", "Unloaded", "Disposed"],
            Unloaded: ["Disposed"],
            Disposed: []
        };
        return transitions[this.state].includes(to);
    };
    TextureLifecycle.prototype.transition = function (to) {
        if (this.canTransition(to)) {
            this.setState(to);
            return true;
        }
        return false;
    };
    return TextureLifecycle;
}());
exports.TextureLifecycle = TextureLifecycle;
