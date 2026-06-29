"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityLogger = void 0;
var EntityLogger = /** @class */ (function () {
    function EntityLogger(entityId) {
        this.prefix = "[entity:".concat(entityId, "]");
    }
    EntityLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    EntityLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    EntityLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    EntityLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    EntityLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    EntityLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return EntityLogger;
}());
exports.EntityLogger = EntityLogger;
