"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContainerResolver = void 0;
var ContainerResolver = /** @class */ (function () {
    function ContainerResolver(container) {
        this.container = container;
    }
    ContainerResolver.prototype.resolve = function (key, scope) {
        var registration = this.container.registry.get(key);
        if (!registration) {
            throw new Error("Service not registered: ".concat(String(key)));
        }
        if (registration.lifetime === "singleton") {
            if (!registration.instance) {
                registration.instance = registration.factory();
            }
            return registration.instance;
        }
        if (registration.lifetime === "scoped") {
            if (!scope) {
                throw new Error("Scoped service requires a scope");
            }
            var scopedKey = "".concat(String(key), ":").concat(scope);
            var cached = this.container.scopeManager.get(scope, scopedKey);
            if (cached) {
                return cached;
            }
            var instance = registration.factory();
            this.container.scopeManager.set(scope, scopedKey, instance);
            return instance;
        }
        return registration.factory();
    };
    ContainerResolver.prototype.resolveMany = function (key) {
        var registration = this.container.registry.get(key);
        if (!registration) {
            return [];
        }
        return [this.resolve(key)];
    };
    return ContainerResolver;
}());
exports.ContainerResolver = ContainerResolver;
