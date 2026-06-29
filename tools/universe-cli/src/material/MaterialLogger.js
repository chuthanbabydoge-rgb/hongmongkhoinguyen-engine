"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialLogger = void 0;
var MaterialLogger = /** @class */ (function () {
    function MaterialLogger(materialId) {
        this.prefix = "[material:".concat(materialId, "]");
    }
    MaterialLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    MaterialLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    MaterialLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    MaterialLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    MaterialLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    MaterialLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return MaterialLogger;
}());
exports.MaterialLogger = MaterialLogger;
