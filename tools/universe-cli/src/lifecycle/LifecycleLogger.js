"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LifecycleLogger = void 0;
var LifecycleLogger = /** @class */ (function () {
    function LifecycleLogger() {
    }
    LifecycleLogger.prototype.log = function (level, message) {
        console.log("[lifecycle][".concat(level, "] ").concat(message));
    };
    LifecycleLogger.prototype.start = function (message) {
        this.log("START", message);
    };
    LifecycleLogger.prototype.success = function (message) {
        this.log("SUCCESS", message);
    };
    LifecycleLogger.prototype.failed = function (message) {
        this.log("FAILED", message);
    };
    LifecycleLogger.prototype.time = function (message) {
        this.log("TIME", message);
    };
    return LifecycleLogger;
}());
exports.LifecycleLogger = LifecycleLogger;
