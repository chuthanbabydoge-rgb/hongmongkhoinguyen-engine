"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PhysicsLogger = void 0;
var PhysicsLogger = /** @class */ (function () {
    function PhysicsLogger(prefix) {
        this.prefix = "[Physics:".concat(prefix, "]");
    }
    PhysicsLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    PhysicsLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    PhysicsLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    PhysicsLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    PhysicsLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " \u2713 ").concat(message));
    };
    PhysicsLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return PhysicsLogger;
}());
exports.PhysicsLogger = PhysicsLogger;
