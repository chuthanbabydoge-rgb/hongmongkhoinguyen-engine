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
exports.NetworkLogger = exports.LogLevel = void 0;
var LogLevel;
(function (LogLevel) {
    LogLevel["Debug"] = "debug";
    LogLevel["Info"] = "info";
    LogLevel["Warn"] = "warn";
    LogLevel["Error"] = "error";
})(LogLevel || (exports.LogLevel = LogLevel = {}));
var NetworkLogger = /** @class */ (function () {
    function NetworkLogger() {
        this.level = LogLevel.Info;
    }
    NetworkLogger.prototype.setLevel = function (level) {
        this.level = level;
    };
    NetworkLogger.prototype.debug = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(LogLevel.Debug)) {
            console.log.apply(console, __spreadArray(["[Network Debug] ".concat(message)], args, false));
        }
    };
    NetworkLogger.prototype.info = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(LogLevel.Info)) {
            console.log.apply(console, __spreadArray(["[Network Info] ".concat(message)], args, false));
        }
    };
    NetworkLogger.prototype.warn = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(LogLevel.Warn)) {
            console.warn.apply(console, __spreadArray(["[Network Warn] ".concat(message)], args, false));
        }
    };
    NetworkLogger.prototype.error = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(LogLevel.Error)) {
            console.error.apply(console, __spreadArray(["[Network Error] ".concat(message)], args, false));
        }
    };
    NetworkLogger.prototype.shouldLog = function (level) {
        var levels = [LogLevel.Debug, LogLevel.Info, LogLevel.Warn, LogLevel.Error];
        return levels.indexOf(level) >= levels.indexOf(this.level);
    };
    return NetworkLogger;
}());
exports.NetworkLogger = NetworkLogger;
