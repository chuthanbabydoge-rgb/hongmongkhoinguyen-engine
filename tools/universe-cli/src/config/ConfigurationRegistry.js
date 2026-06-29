"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ConfigurationRegistry = void 0;
var ConfigurationRegistry = /** @class */ (function () {
    function ConfigurationRegistry() {
        this.registrations = new Map();
    }
    ConfigurationRegistry.prototype.register = function (key, registration) {
        this.registrations.set(key, registration);
    };
    ConfigurationRegistry.prototype.get = function (key) {
        return this.registrations.get(key);
    };
    ConfigurationRegistry.prototype.remove = function (key) {
        return this.registrations.delete(key);
    };
    ConfigurationRegistry.prototype.has = function (key) {
        return this.registrations.has(key);
    };
    ConfigurationRegistry.prototype.getAll = function () {
        return new Map(this.registrations);
    };
    ConfigurationRegistry.prototype.clear = function () {
        this.registrations.clear();
    };
    ConfigurationRegistry.prototype.getByScope = function (scope) {
        return Array.from(this.registrations.values()).filter(function (reg) { return reg.scope === scope; });
    };
    return ConfigurationRegistry;
}());
exports.ConfigurationRegistry = ConfigurationRegistry;
