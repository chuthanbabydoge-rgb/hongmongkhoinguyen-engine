"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldLogger = void 0;
var WorldLogger = /** @class */ (function () {
    function WorldLogger(worldId) {
        this.prefix = "[world:".concat(worldId, "]");
    }
    WorldLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    WorldLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    WorldLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    WorldLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    WorldLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    WorldLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return WorldLogger;
}());
exports.WorldLogger = WorldLogger;
