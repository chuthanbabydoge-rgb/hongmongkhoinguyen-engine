"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetLogger = void 0;
var AssetLogger = /** @class */ (function () {
    function AssetLogger(assetId) {
        this.prefix = "[asset:".concat(assetId, "]");
    }
    AssetLogger.prototype.log = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    AssetLogger.prototype.info = function (message) {
        console.info("".concat(this.prefix, " ").concat(message));
    };
    AssetLogger.prototype.warn = function (message) {
        console.warn("".concat(this.prefix, " ").concat(message));
    };
    AssetLogger.prototype.error = function (message) {
        console.error("".concat(this.prefix, " ").concat(message));
    };
    AssetLogger.prototype.success = function (message) {
        console.log("".concat(this.prefix, " ").concat(message));
    };
    AssetLogger.prototype.debug = function (message) {
        console.debug("".concat(this.prefix, " ").concat(message));
    };
    return AssetLogger;
}());
exports.AssetLogger = AssetLogger;
