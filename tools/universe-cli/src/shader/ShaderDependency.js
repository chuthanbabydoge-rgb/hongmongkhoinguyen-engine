"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderDependencyResolver = void 0;
var ShaderDependencyResolver = /** @class */ (function () {
    function ShaderDependencyResolver() {
        this.dependencies = new Map();
    }
    ShaderDependencyResolver.prototype.addDependency = function (shaderId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(shaderId)) !== null && _a !== void 0 ? _a : [];
        deps.push(dependencyId);
        this.dependencies.set(shaderId, deps);
    };
    ShaderDependencyResolver.prototype.getDependencies = function (shaderId) {
        var _a;
        return (_a = this.dependencies.get(shaderId)) !== null && _a !== void 0 ? _a : [];
    };
    ShaderDependencyResolver.prototype.resolve = function (shaderId) {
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
        resolveRecursive(shaderId);
        return resolved;
    };
    ShaderDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return ShaderDependencyResolver;
}());
exports.ShaderDependencyResolver = ShaderDependencyResolver;
