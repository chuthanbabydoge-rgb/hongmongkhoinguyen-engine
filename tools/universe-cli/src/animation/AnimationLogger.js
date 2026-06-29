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
exports.AnimationLogger = exports.AnimationLogLevel = void 0;
var AnimationLogLevel;
(function (AnimationLogLevel) {
    AnimationLogLevel["Debug"] = "debug";
    AnimationLogLevel["Info"] = "info";
    AnimationLogLevel["Warn"] = "warn";
    AnimationLogLevel["Error"] = "error";
})(AnimationLogLevel || (exports.AnimationLogLevel = AnimationLogLevel = {}));
var AnimationLogger = /** @class */ (function () {
    function AnimationLogger(logLevel) {
        if (logLevel === void 0) { logLevel = AnimationLogLevel.Info; }
        this.logLevel = logLevel;
    }
    AnimationLogger.prototype.setLogLevel = function (level) {
        this.logLevel = level;
    };
    AnimationLogger.prototype.getLogLevel = function () {
        return this.logLevel;
    };
    AnimationLogger.prototype.debug = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AnimationLogLevel.Debug)) {
            console.debug.apply(console, __spreadArray(["[Animation Debug] ".concat(message)], args, false));
        }
    };
    AnimationLogger.prototype.info = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AnimationLogLevel.Info)) {
            console.info.apply(console, __spreadArray(["[Animation Info] ".concat(message)], args, false));
        }
    };
    AnimationLogger.prototype.warn = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AnimationLogLevel.Warn)) {
            console.warn.apply(console, __spreadArray(["[Animation Warn] ".concat(message)], args, false));
        }
    };
    AnimationLogger.prototype.error = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AnimationLogLevel.Error)) {
            console.error.apply(console, __spreadArray(["[Animation Error] ".concat(message)], args, false));
        }
    };
    AnimationLogger.prototype.shouldLog = function (level) {
        var levels = [AnimationLogLevel.Debug, AnimationLogLevel.Info, AnimationLogLevel.Warn, AnimationLogLevel.Error];
        return levels.indexOf(level) >= levels.indexOf(this.logLevel);
    };
    return AnimationLogger;
}());
exports.AnimationLogger = AnimationLogger;
