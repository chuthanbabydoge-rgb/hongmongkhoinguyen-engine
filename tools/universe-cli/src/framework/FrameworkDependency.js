"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkDependencyResolver = void 0;
var FrameworkDependencyResolver = /** @class */ (function () {
    function FrameworkDependencyResolver() {
        this.dependencies = new Map();
    }
    FrameworkDependencyResolver.prototype.addDependency = function (frameworkId, dependencyId) {
        var _a;
        var deps = (_a = this.dependencies.get(frameworkId)) !== null && _a !== void 0 ? _a : [];
        if (!deps.includes(dependencyId)) {
            deps.push(dependencyId);
            this.dependencies.set(frameworkId, deps);
        }
    };
    FrameworkDependencyResolver.prototype.resolve = function (frameworkId) {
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
        resolveRecursive(frameworkId);
        return resolved;
    };
    FrameworkDependencyResolver.prototype.detectCircular = function (frameworkId) {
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
        detect(frameworkId);
        return circular;
    };
    FrameworkDependencyResolver.prototype.detectMissing = function (frameworkId, availableFrameworks) {
        var missing = [];
        var deps = this.resolve(frameworkId);
        for (var _i = 0, deps_3 = deps; _i < deps_3.length; _i++) {
            var dep = deps_3[_i];
            if (!availableFrameworks.has(dep)) {
                missing.push("".concat(frameworkId, " depends on missing ").concat(dep));
            }
        }
        return missing;
    };
    FrameworkDependencyResolver.prototype.clear = function () {
        this.dependencies.clear();
    };
    return FrameworkDependencyResolver;
}());
exports.FrameworkDependencyResolver = FrameworkDependencyResolver;
