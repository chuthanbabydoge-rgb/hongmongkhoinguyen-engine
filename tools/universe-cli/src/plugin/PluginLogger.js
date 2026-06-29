"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginLogger = void 0;
var PluginLogger = /** @class */ (function () {
    function PluginLogger(pluginName) {
        this.pluginName = pluginName;
    }
    PluginLogger.prototype.log = function (message) {
        console.log("[plugin:".concat(this.pluginName, "] ").concat(message));
    };
    PluginLogger.prototype.info = function (message) {
        console.info("[plugin:".concat(this.pluginName, "][info] ").concat(message));
    };
    PluginLogger.prototype.warn = function (message) {
        console.warn("[plugin:".concat(this.pluginName, "][warn] ").concat(message));
    };
    PluginLogger.prototype.error = function (message) {
        console.error("[plugin:".concat(this.pluginName, "][error] ").concat(message));
    };
    PluginLogger.prototype.debug = function (message) {
        console.debug("[plugin:".concat(this.pluginName, "][debug] ").concat(message));
    };
    return PluginLogger;
}());
exports.PluginLogger = PluginLogger;
