"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.WorldDependencyResolver = void 0;
var WorldDependencyResolver = /** @class */ (function () {
    function WorldDependencyResolver() {
        this.dependencies = new Map();
    }
    WorldDependencyResolver.prototype.addDependency = function (worldId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(worldId)) !== null && _a !== void 0 ? _a : [];
        if (!deps.includes(dependencyId)) {
            deps.push(dependencyId);
            this.dependencies.set(worldId, deps);
        }
    };
    WorldDependencyResolver.prototype.resolve = function (worldId) {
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
        resolveRecursive(worldId);
        return resolved;
    };
    WorldDependencyResolver.prototype.detectCircular = function (worldId) {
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
        detect(worldId);
        return circular;
    };
    WorldDependencyResolver.prototype.checkMissing = function (worldId, available) {
        var _a;
        var deps = (_a = this.dependencies.get(worldId)) !== null && _a !== void 0 ? _a : [];
        return deps.filter(function (dep) { return !available.has(dep); });
    };
    WorldDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return WorldDependencyResolver;
}());
exports.WorldDependencyResolver = WorldDependencyResolver;
