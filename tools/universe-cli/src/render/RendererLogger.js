"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.RendererLogger = void 0;
var RendererLogger = /** @class */ (function () {
    function RendererLogger(rendererId) {
        this.prefix = "[renderer:".concat(rendererId, "]");
    }
    RendererLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    RendererLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    RendererLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    RendererLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    RendererLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    RendererLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return RendererLogger;
}());
exports.RendererLogger = RendererLogger;
