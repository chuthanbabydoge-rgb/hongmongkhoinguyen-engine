"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProjectDependencyResolver = void 0;
var ProjectDependencyResolver = /** @class */ (function () {
    function ProjectDependencyResolver() {
        this.dependencies = new Map();
    }
    ProjectDependencyResolver.prototype.addDependency = function (projectId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(projectId)) !== null && _a !== void 0 ? _a : [];
        if (!deps.includes(dependencyId)) {
            deps.push(dependencyId);
            this.dependencies.set(projectId, deps);
        }
    };
    ProjectDependencyResolver.prototype.resolve = function (projectId) {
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
        resolveRecursive(projectId);
        return resolved;
    };
    ProjectDependencyResolver.prototype.detectCircular = function (projectId) {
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
        detect(projectId);
        return circular;
    };
    ProjectDependencyResolver.prototype.detectMissing = function (projectId, availableProjects) {
        var missing = [];
        var deps = this.resolve(projectId);
        for (var _i = 0, deps_3 = deps; _i < deps_3.length; _i++) {
            var dep = deps_3[_i];
            if (!availableProjects.has(dep)) {
                missing.push("".concat(projectId, " depends on missing ").concat(dep));
            }
        }
        return missing;
    };
    ProjectDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return ProjectDependencyResolver;
}());
exports.ProjectDependencyResolver = ProjectDependencyResolver;
