"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.EntityDependencyResolver = void 0;
var EntityDependencyResolver = /** @class */ (function () {
    function EntityDependencyResolver() {
        this.dependencies = new Map();
    }
    EntityDependencyResolver.prototype.addDependency = function (entityId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(entityId)) !== null && _a !== void 0 ? _a : [];
        if (!deps.includes(dependencyId)) {
            deps.push(dependencyId);
            this.dependencies.set(entityId, deps);
        }
    };
    EntityDependencyResolver.prototype.resolve = function (entityId) {
        var _this = this;
        var resolved = [];
        var visited = new Set();
        var resolveRecursive = function (id) {
            var _a;
            if (visited.has(id)) {
                return;
            }
            visited.add(id);
            var deps = (_a = _this.dependencies.get(id)) !== null && _a !== void 0 ? _a : [];
            for (var _i = 0, deps_1 = deps; _i < deps_1.length; _i++) {
                var dep = deps_1[_i];
                resolveRecursive(dep);
                if (!resolved.includes(dep)) {
                    resolved.push(dep);
                }
            }
        };
        resolveRecursive(entityId);
        return resolved;
    };
    EntityDependencyResolver.prototype.detectCircular = function (entityId) {
        var _this = this;
        var circular = [];
        var visited = new Set();
        var recursionStack = new Set();
        var detect = function (id) {
            var _a;
            visited.add(id);
            recursionStack.add(id);
            var deps = (_a = _this.dependencies.get(id)) !== null && _a !== void 0 ? _a : [];
            for (var _i = 0, deps_2 = deps; _i < deps_2.length; _i++) {
                var dep = deps_2[_i];
                if (!visited.has(dep)) {
                    if (detect(dep)) {
                        circular.push("".concat(id, " -> ").concat(dep));
                        return true;
                    }
                }
                else if (recursionStack.has(dep)) {
                    circular.push("".concat(id, " -> ").concat(dep));
                    return true;
                }
            }
            recursionStack.delete(id);
            return false;
        };
        detect(entityId);
        return circular;
    };
    EntityDependencyResolver.prototype.checkMissing = function (entityId, available) {
        var _a;
        var deps = (_a = this.dependencies.get(entityId)) !== null && _a !== void 0 ? _a : [];
        return deps.filter(function (dep) { return !available.has(dep); });
    };
    EntityDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return EntityDependencyResolver;
}());
exports.EntityDependencyResolver = EntityDependencyResolver;
