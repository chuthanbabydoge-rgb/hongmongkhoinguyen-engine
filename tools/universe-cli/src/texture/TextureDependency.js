"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureDependencyResolver = void 0;
var TextureDependencyResolver = /** @class */ (function () {
    function TextureDependencyResolver() {
        this.dependencies = new Map();
    }
    TextureDependencyResolver.prototype.addDependency = function (textureId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(textureId)) !== null && _a !== void 0 ? _a : [];
        deps.push(dependencyId);
        this.dependencies.set(textureId, deps);
    };
    TextureDependencyResolver.prototype.getDependencies = function (textureId) {
        var _a;
        return (_a = this.dependencies.get(textureId)) !== null && _a !== void 0 ? _a : [];
    };
    TextureDependencyResolver.prototype.resolve = function (textureId) {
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
        resolveRecursive(textureId);
        return resolved;
    };
    TextureDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return TextureDependencyResolver;
}());
exports.TextureDependencyResolver = TextureDependencyResolver;
