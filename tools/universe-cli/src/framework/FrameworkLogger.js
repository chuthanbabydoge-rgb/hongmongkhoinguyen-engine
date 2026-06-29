"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkLogger = void 0;
var FrameworkLogger = /** @class */ (function () {
    function FrameworkLogger(frameworkName) {
        this.prefix = "[framework:".concat(frameworkName, "]");
    }
    FrameworkLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    FrameworkLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    FrameworkLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    FrameworkLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    FrameworkLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    FrameworkLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return FrameworkLogger;
}());
exports.FrameworkLogger = FrameworkLogger;
