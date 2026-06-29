"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.LifecycleRegistry = void 0;
var LifecycleRegistry = /** @class */ (function () {
    function LifecycleRegistry() {
        this.items = new Map();
    }
    LifecycleRegistry.prototype.register = function (name, lifecycle) {
        this.items.set(name, lifecycle);
    };
    LifecycleRegistry.prototype.remove = function (name) {
        this.items.delete(name);
    };
    LifecycleRegistry.prototype.find = function (name) {
        return this.items.get(name);
    };
    LifecycleRegistry.prototype.list = function () {
        return Array.from(this.items.values());
    };
    return LifecycleRegistry;
}());
exports.LifecycleRegistry = LifecycleRegistry;
