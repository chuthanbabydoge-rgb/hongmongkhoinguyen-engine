"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderLogger = void 0;
var ShaderLogger = /** @class */ (function () {
    function ShaderLogger(shaderId) {
        this.prefix = "[shader:".concat(shaderId, "]");
    }
    ShaderLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    ShaderLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    ShaderLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    ShaderLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    ShaderLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    ShaderLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return ShaderLogger;
}());
exports.ShaderLogger = ShaderLogger;
