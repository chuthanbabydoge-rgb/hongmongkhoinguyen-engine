"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureLogger = void 0;
var TextureLogger = /** @class */ (function () {
    function TextureLogger(textureId) {
        this.prefix = "[texture:".concat(textureId, "]");
    }
    TextureLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    TextureLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    TextureLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    TextureLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    TextureLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    TextureLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return TextureLogger;
}());
exports.TextureLogger = TextureLogger;
