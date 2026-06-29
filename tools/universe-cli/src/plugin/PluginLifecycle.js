"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginLifecycleManager = void 0;
var PluginLifecycleManager = /** @class */ (function () {
    function PluginLifecycleManager() {
        this.states = new Map();
    }
    PluginLifecycleManager.prototype.transition = function (pluginName, from, to) {
        var validTransitions = {
            unloaded: ["loaded", "error"],
            loaded: ["activated", "unloaded", "error"],
            activated: ["deactivated", "error"],
            deactivated: ["activated", "unloaded", "error"],
            error: ["unloaded"]
        };
        var allowed = validTransitions[from];
        if (!allowed.includes(to)) {
            return false;
        }
        this.recordState(pluginName, to);
        return true;
    };
    PluginLifecycleManager.prototype.recordState = function (pluginName, state, error) {
        var _a;
        var history = (_a = this.states.get(pluginName)) !== null && _a !== void 0 ? _a : [];
        history.push({
            state: state,
            timestamp: Date.now(),
            error: error
        });
        this.states.set(pluginName, history);
    };
    PluginLifecycleManager.prototype.getHistory = function (pluginName) {
        var _a;
        return (_a = this.states.get(pluginName)) !== null && _a !== void 0 ? _a : [];
    };
    PluginLifecycleManager.prototype.getCurrentState = function (pluginName) {
        var _a, _b;
        var history = this.states.get(pluginName);
        return (_b = (_a = history === null || history === void 0 ? void 0 : history[history.length - 1]) === null || _a === void 0 ? void 0 : _a.state) !== null && _b !== void 0 ? _b : "unloaded";
    };
    return PluginLifecycleManager;
}());
exports.PluginLifecycleManager = PluginLifecycleManager;
