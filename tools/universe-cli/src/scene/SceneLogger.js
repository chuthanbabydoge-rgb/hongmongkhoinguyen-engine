"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SceneLogger = void 0;
var SceneLogger = /** @class */ (function () {
    function SceneLogger(sceneId) {
        this.prefix = "[scene:".concat(sceneId, "]");
    }
    SceneLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    SceneLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    SceneLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    SceneLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    SceneLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    SceneLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return SceneLogger;
}());
exports.SceneLogger = SceneLogger;
