"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkLifecycleManager = void 0;
var FrameworkLifecycleManager = /** @class */ (function () {
    function FrameworkLifecycleManager() {
        this.states = new Map();
        this.history = new Map();
    }
    FrameworkLifecycleManager.prototype.transition = function (frameworkId, from, to) {
        var _a;
        var currentState = this.states.get(frameworkId);
        if (currentState !== from) {
            return false;
        }
        var validTransitions = {
            created: ["loaded"],
            loaded: ["validated"],
            validated: ["installed"],
            installed: ["initialized"],
            initialized: ["running"],
            running: ["stopped"],
            stopped: ["disposed"],
            disposed: []
        };
        if (!validTransitions[from].includes(to)) {
            return false;
        }
        this.states.set(frameworkId, to);
        var history = (_a = this.history.get(frameworkId)) !== null && _a !== void 0 ? _a : [];
        history.push(to);
        this.history.set(frameworkId, history);
        return true;
    };
    FrameworkLifecycleManager.prototype.getState = function (frameworkId) {
        return this.states.get(frameworkId);
    };
    FrameworkLifecycleManager.prototype.setState = function (frameworkId, state) {
        this.states.set(frameworkId, state);
    };
    FrameworkLifecycleManager.prototype.getHistory = function (frameworkId) {
        var _a;
        return (_a = this.history.get(frameworkId)) !== null && _a !== void 0 ? _a : [];
    };
    FrameworkLifecycleManager.prototype.clear = function (frameworkId) {
        this.states.delete(frameworkId);
        this.history.delete(frameworkId);
    };
    FrameworkLifecycleManager.prototype.clearAll = function () {
        this.states.clear();
        this.history.clear();
    };
    return FrameworkLifecycleManager;
}());
exports.FrameworkLifecycleManager = FrameworkLifecycleManager;
