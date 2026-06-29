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
exports.AudioLogger = exports.AudioLogLevel = void 0;
var AudioLogLevel;
(function (AudioLogLevel) {
    AudioLogLevel["Debug"] = "debug";
    AudioLogLevel["Info"] = "info";
    AudioLogLevel["Warn"] = "warn";
    AudioLogLevel["Error"] = "error";
})(AudioLogLevel || (exports.AudioLogLevel = AudioLogLevel = {}));
var AudioLogger = /** @class */ (function () {
    function AudioLogger(logLevel) {
        if (logLevel === void 0) { logLevel = AudioLogLevel.Info; }
        this.logLevel = logLevel;
    }
    AudioLogger.prototype.setLogLevel = function (level) {
        this.logLevel = level;
    };
    AudioLogger.prototype.getLogLevel = function () {
        return this.logLevel;
    };
    AudioLogger.prototype.debug = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AudioLogLevel.Debug)) {
            console.debug.apply(console, __spreadArray(["[Audio Debug] ".concat(message)], args, false));
        }
    };
    AudioLogger.prototype.info = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AudioLogLevel.Info)) {
            console.info.apply(console, __spreadArray(["[Audio Info] ".concat(message)], args, false));
        }
    };
    AudioLogger.prototype.warn = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AudioLogLevel.Warn)) {
            console.warn.apply(console, __spreadArray(["[Audio Warn] ".concat(message)], args, false));
        }
    };
    AudioLogger.prototype.error = function (message) {
        var args = [];
        for (var _i = 1; _i < arguments.length; _i++) {
            args[_i - 1] = arguments[_i];
        }
        if (this.shouldLog(AudioLogLevel.Error)) {
            console.error.apply(console, __spreadArray(["[Audio Error] ".concat(message)], args, false));
        }
    };
    AudioLogger.prototype.shouldLog = function (level) {
        var levels = [AudioLogLevel.Debug, AudioLogLevel.Info, AudioLogLevel.Warn, AudioLogLevel.Error];
        return levels.indexOf(level) >= levels.indexOf(this.logLevel);
    };
    return AudioLogger;
}());
exports.AudioLogger = AudioLogger;
