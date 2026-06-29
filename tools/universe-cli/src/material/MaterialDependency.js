"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialDependencyResolver = void 0;
var MaterialDependencyResolver = /** @class */ (function () {
    function MaterialDependencyResolver() {
        this.dependencies = new Map();
    }
    MaterialDependencyResolver.prototype.addDependency = function (materialId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(materialId)) !== null && _a !== void 0 ? _a : [];
        deps.push(dependencyId);
        this.dependencies.set(materialId, deps);
    };
    MaterialDependencyResolver.prototype.getDependencies = function (materialId) {
        var _a;
        return (_a = this.dependencies.get(materialId)) !== null && _a !== void 0 ? _a : [];
    };
    MaterialDependencyResolver.prototype.resolve = function (materialId) {
        var _this = this;
        var resolved = [];
        var visited = new Set();
        var resolveRecursive = function (id) {
            var _a;
            if (visited.has(id))
                return;
            visited.add(id);
            var deps = (_a = _this.dependencies.get(id)) !== null && _a !== void 0 ? _a : [];
            for (var _i = 0, deps_1 = deps; _i < deps_1.length; _i++) {
                var dep = deps_1[_i];
                resolveRecursive(dep);
                resolved.push(dep);
            }
        };
        resolveRecursive(materialId);
        return resolved;
    };
    MaterialDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return MaterialDependencyResolver;
}());
exports.MaterialDependencyResolver = MaterialDependencyResolver;
