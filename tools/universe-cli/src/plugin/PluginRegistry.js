"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginRegistry = void 0;
var PluginRegistry = /** @class */ (function () {
    function PluginRegistry() {
        this.plugins = new Map();
    }
    PluginRegistry.prototype.register = function (plugin) {
        this.plugins.set(plugin.name, plugin);
    };
    PluginRegistry.prototype.unregister = function (name) {
        return this.plugins.delete(name);
    };
    PluginRegistry.prototype.get = function (name) {
        return this.plugins.get(name);
    };
    PluginRegistry.prototype.has = function (name) {
        return this.plugins.has(name);
    };
    PluginRegistry.prototype.getAll = function () {
        return Array.from(this.plugins.values());
    };
    PluginRegistry.prototype.getEnabled = function () {
        return Array.from(this.plugins.values()).filter(function (p) { return p.enabled; });
    };
    PluginRegistry.prototype.getDisabled = function () {
        return Array.from(this.plugins.values()).filter(function (p) { return !p.enabled; });
    };
    PluginRegistry.prototype.enable = function (name) {
        var plugin = this.plugins.get(name);
        if (plugin) {
            plugin.enabled = true;
            return true;
        }
        return false;
    };
    PluginRegistry.prototype.disable = function (name) {
        var plugin = this.plugins.get(name);
        if (plugin) {
            plugin.enabled = false;
            return true;
        }
        return false;
    };
    PluginRegistry.prototype.clear = function () {
        this.plugins.clear();
    };
    return PluginRegistry;
}());
exports.PluginRegistry = PluginRegistry;
