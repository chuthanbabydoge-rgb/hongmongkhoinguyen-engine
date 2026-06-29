"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContainerRegistry = void 0;
var ContainerRegistry = /** @class */ (function () {
    function ContainerRegistry() {
        this.registrations = new Map();
    }
    ContainerRegistry.prototype.register = function (registration) {
        this.registrations.set(this.toKey(registration.key), registration);
    };
    ContainerRegistry.prototype.get = function (key) {
        return this.registrations.get(this.toKey(key));
    };
    ContainerRegistry.prototype.remove = function (key) {
        return this.registrations.delete(this.toKey(key));
    };
    ContainerRegistry.prototype.clear = function () {
        this.registrations.clear();
    };
    ContainerRegistry.prototype.entries = function () {
        return Array.from(this.registrations.values());
    };
    ContainerRegistry.prototype.toKey = function (key) {
        if (typeof key === "string" || typeof key === "symbol") {
            return String(key);
        }
        return key.name || key.toString();
    };
    return ContainerRegistry;
}());
exports.ContainerRegistry = ContainerRegistry;
