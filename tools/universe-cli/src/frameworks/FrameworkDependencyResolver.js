"use strict";
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FrameworkDependencyResolver = void 0;
var FrameworkDependencyResolver = /** @class */ (function () {
    function FrameworkDependencyResolver(frameworkRegistry, moduleRegistry) {
        this.frameworkRegistry = frameworkRegistry;
        this.moduleRegistry = moduleRegistry;
    }
    FrameworkDependencyResolver.prototype.resolve = function (frameworkId) {
        var _this = this;
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            throw new Error("Framework not found: ".concat(frameworkId));
        }
        var resolved = new Set();
        var visited = new Set();
        var stack = [];
        var resolveDependencies = function (currentId, type) {
            if (stack.includes(currentId)) {
                throw new Error("Dependency cycle detected: ".concat(stack.join(" -> "), " -> ").concat(currentId));
            }
            if (visited.has(currentId)) {
                return;
            }
            visited.add(currentId);
            stack.push(currentId);
            if (type === "framework") {
                var currentFramework = _this.frameworkRegistry.find(currentId);
                if (!currentFramework) {
                    throw new Error("Framework not found: ".concat(currentId));
                }
                for (var _i = 0, _a = currentFramework.dependencies; _i < _a.length; _i++) {
                    var depId = _a[_i];
                    resolveDependencies(depId, "framework");
                }
                for (var _b = 0, _c = currentFramework.modules; _b < _c.length; _b++) {
                    var moduleId = _c[_b];
                    var module_1 = _this.moduleRegistry.find(moduleId);
                    if (module_1) {
                        resolveDependencies(moduleId, "module");
                    }
                }
            }
            else {
                var currentModule = _this.moduleRegistry.find(currentId);
                if (!currentModule) {
                    throw new Error("Module not found: ".concat(currentId));
                }
                for (var _d = 0, _e = currentModule.dependencies; _d < _e.length; _d++) {
                    var depId = _e[_d];
                    resolveDependencies(depId, "module");
                }
            }
            resolved.add(currentId);
            stack.pop();
        };
        resolveDependencies(frameworkId, "framework");
        return Array.from(resolved);
    };
    FrameworkDependencyResolver.prototype.resolveAll = function (frameworkIds) {
        var allDependencies = new Set();
        for (var _i = 0, frameworkIds_1 = frameworkIds; _i < frameworkIds_1.length; _i++) {
            var frameworkId = frameworkIds_1[_i];
            var deps = this.resolve(frameworkId);
            deps.forEach(function (dep) { return allDependencies.add(dep); });
        }
        return Array.from(allDependencies);
    };
    FrameworkDependencyResolver.prototype.buildDependencyGraph = function (frameworkId) {
        var _this = this;
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            throw new Error("Framework not found: ".concat(frameworkId));
        }
        var nodes = new Map();
        var visited = new Set();
        var buildNode = function (id, type) {
            if (nodes.has(id)) {
                return nodes.get(id);
            }
            var node = {
                id: id,
                type: type,
                dependencies: [],
                dependents: []
            };
            nodes.set(id, node);
            if (type === "framework") {
                var currentFramework = _this.frameworkRegistry.find(id);
                if (currentFramework) {
                    node.dependencies = __spreadArray(__spreadArray([], currentFramework.dependencies, true), currentFramework.modules, true);
                    for (var _i = 0, _a = node.dependencies; _i < _a.length; _i++) {
                        var depId = _a[_i];
                        if (!visited.has(depId)) {
                            visited.add(depId);
                            var depType = currentFramework.dependencies.includes(depId) ? "framework" : "module";
                            var depNode = buildNode(depId, depType);
                            depNode.dependents.push(id);
                        }
                    }
                }
            }
            else {
                var currentModule = _this.moduleRegistry.find(id);
                if (currentModule) {
                    node.dependencies = currentModule.dependencies;
                    for (var _b = 0, _c = node.dependencies; _b < _c.length; _b++) {
                        var depId = _c[_b];
                        if (!visited.has(depId)) {
                            visited.add(depId);
                            var depNode = buildNode(depId, "module");
                            depNode.dependents.push(id);
                        }
                    }
                }
            }
            return node;
        };
        buildNode(frameworkId, "framework");
        return Array.from(nodes.values());
    };
    FrameworkDependencyResolver.prototype.validateDependencies = function (frameworkId) {
        var errors = [];
        var framework = this.frameworkRegistry.find(frameworkId);
        if (!framework) {
            return { valid: false, errors: ["Framework not found: ".concat(frameworkId)] };
        }
        for (var _i = 0, _a = framework.dependencies; _i < _a.length; _i++) {
            var depId = _a[_i];
            if (!this.frameworkRegistry.has(depId)) {
                errors.push("Framework dependency not found: ".concat(depId));
            }
        }
        for (var _b = 0, _c = framework.modules; _b < _c.length; _b++) {
            var moduleId = _c[_b];
            if (!this.moduleRegistry.has(moduleId)) {
                errors.push("Module not found: ".concat(moduleId));
            }
        }
        try {
            this.resolve(frameworkId);
        }
        catch (error) {
            errors.push(error instanceof Error ? error.message : String(error));
        }
        return {
            valid: errors.length === 0,
            errors: errors
        };
    };
    return FrameworkDependencyResolver;
}());
exports.FrameworkDependencyResolver = FrameworkDependencyResolver;
