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
exports.LogEntry = exports.AILogger = void 0;
var AISettings_js_1 = require("./AISettings.js");
var AILogger = /** @class */ (function () {
    function AILogger() {
        this.enabled = true;
        this.logLevel = AISettings_js_1.LogLevel.Info;
        this.logs = [];
    }
    AILogger.prototype.debug = function (message, context) {
        if (!this.enabled || this.logLevel > AISettings_js_1.LogLevel.Debug) {
            return;
        }
        this.log(AISettings_js_1.LogLevel.Debug, message, context);
    };
    AILogger.prototype.info = function (message, context) {
        if (!this.enabled || this.logLevel > AISettings_js_1.LogLevel.Info) {
            return;
        }
        this.log(AISettings_js_1.LogLevel.Info, message, context);
    };
    AILogger.prototype.warning = function (message, context) {
        if (!this.enabled || this.logLevel > AISettings_js_1.LogLevel.Warning) {
            return;
        }
        this.log(AISettings_js_1.LogLevel.Warning, message, context);
    };
    AILogger.prototype.error = function (message, context) {
        if (!this.enabled || this.logLevel > AISettings_js_1.LogLevel.Error) {
            return;
        }
        this.log(AISettings_js_1.LogLevel.Error, message, context);
    };
    AILogger.prototype.log = function (level, message, context) {
        var entry = new LogEntry(level, message, context, Date.now());
        this.logs.push(entry);
        if (this.logs.length > 1000) {
            this.logs.shift();
        }
    };
    AILogger.prototype.getLogs = function () {
        return __spreadArray([], this.logs, true);
    };
    AILogger.prototype.getLogsByLevel = function (level) {
        return this.logs.filter(function (log) { return log.level === level; });
    };
    AILogger.prototype.clearLogs = function () {
        this.logs = [];
    };
    AILogger.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AILogger.prototype.isEnabled = function () {
        return this.enabled;
    };
    AILogger.prototype.setLogLevel = function (level) {
        this.logLevel = level;
    };
    AILogger.prototype.getLogLevel = function () {
        return this.logLevel;
    };
    AILogger.prototype.clone = function () {
        var clone = new AILogger();
        clone.enabled = this.enabled;
        clone.logLevel = this.logLevel;
        clone.logs = this.logs.map(function (log) { return log.clone(); });
        return clone;
    };
    return AILogger;
}());
exports.AILogger = AILogger;
var LogEntry = /** @class */ (function () {
    function LogEntry(level, message, context, timestamp) {
        this.level = level;
        this.message = message;
        this.context = context;
        this.timestamp = timestamp;
    }
    LogEntry.prototype.clone = function () {
        return new LogEntry(this.level, this.message, this.context, this.timestamp);
    };
    return LogEntry;
}());
exports.LogEntry = LogEntry;
