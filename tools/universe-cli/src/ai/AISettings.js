"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LogLevel = exports.AISettings = void 0;
var AISettings = /** @class */ (function () {
    function AISettings() {
        this.debugMode = false;
        this.logLevel = LogLevel.Info;
        this.maxAgents = 1000;
        this.updateInterval = 0.016;
        this.enableProfiling = false;
        this.enableValidation = true;
    }
    AISettings.prototype.setDebugMode = function (enabled) {
        this.debugMode = enabled;
    };
    AISettings.prototype.isDebugMode = function () {
        return this.debugMode;
    };
    AISettings.prototype.setLogLevel = function (level) {
        this.logLevel = level;
    };
    AISettings.prototype.getLogLevel = function () {
        return this.logLevel;
    };
    AISettings.prototype.setMaxAgents = function (max) {
        this.maxAgents = Math.max(1, max);
    };
    AISettings.prototype.getMaxAgents = function () {
        return this.maxAgents;
    };
    AISettings.prototype.setUpdateInterval = function (interval) {
        this.updateInterval = Math.max(0.001, interval);
    };
    AISettings.prototype.getUpdateInterval = function () {
        return this.updateInterval;
    };
    AISettings.prototype.setProfilingEnabled = function (enabled) {
        this.enableProfiling = enabled;
    };
    AISettings.prototype.isProfilingEnabled = function () {
        return this.enableProfiling;
    };
    AISettings.prototype.setValidationEnabled = function (enabled) {
        this.enableValidation = enabled;
    };
    AISettings.prototype.isValidationEnabled = function () {
        return this.enableValidation;
    };
    AISettings.prototype.clone = function () {
        var clone = new AISettings();
        clone.debugMode = this.debugMode;
        clone.logLevel = this.logLevel;
        clone.maxAgents = this.maxAgents;
        clone.updateInterval = this.updateInterval;
        clone.enableProfiling = this.enableProfiling;
        clone.enableValidation = this.enableValidation;
        return clone;
    };
    return AISettings;
}());
exports.AISettings = AISettings;
var LogLevel;
(function (LogLevel) {
    LogLevel[LogLevel["Debug"] = 0] = "Debug";
    LogLevel[LogLevel["Info"] = 1] = "Info";
    LogLevel[LogLevel["Warning"] = 2] = "Warning";
    LogLevel[LogLevel["Error"] = 3] = "Error";
    LogLevel[LogLevel["None"] = 4] = "None";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
