"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageDependencyResolver = void 0;
var PackageVersion_js_1 = require("./PackageVersion.js");
var PackageDependencyResolver = /** @class */ (function () {
    function PackageDependencyResolver() {
    }
    PackageDependencyResolver.prototype.resolveDependencies = function (packageName, version, dependencies, installed) {
        var node = {
            name: packageName,
            version: version,
            dependencies: []
        };
        var visited = new Set();
        this.resolveRecursive(packageName, version, dependencies, installed, node, visited);
        return node;
    };
    PackageDependencyResolver.prototype.resolveRecursive = function (packageName, version, dependencies, installed, node, visited) {
        var key = "".concat(packageName, "@").concat(version);
        if (visited.has(key)) {
            throw new Error("Circular dependency detected: ".concat(key));
        }
        visited.add(key);
        for (var _i = 0, _a = Object.entries(dependencies); _i < _a.length; _i++) {
            var _b = _a[_i], depName = _b[0], depRange = _b[1];
            var installedVersion = installed.get(depName);
            if (installedVersion && PackageVersion_js_1.PackageVersion.satisfies(installedVersion, depRange)) {
                node.dependencies.push({
                    name: depName,
                    version: installedVersion,
                    dependencies: []
                });
            }
            else {
                node.dependencies.push({
                    name: depName,
                    version: depRange,
                    dependencies: []
                });
            }
        }
    };
    PackageDependencyResolver.prototype.detectCircularDependencies = function (dependencies) {
        var graph = new Map();
        var circular = [];
        for (var _i = 0, _a = Object.entries(dependencies); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], deps = _b[1];
            graph.set(name_1, Object.keys(deps));
        }
        var visited = new Set();
        var recursionStack = new Set();
        var detect = function (node) {
            var _a;
            visited.add(node);
            recursionStack.add(node);
            var neighbors = (_a = graph.get(node)) !== null && _a !== void 0 ? _a : [];
            for (var _i = 0, neighbors_1 = neighbors; _i < neighbors_1.length; _i++) {
                var neighbor = neighbors_1[_i];
                if (!visited.has(neighbor)) {
                    if (detect(neighbor)) {
                        circular.push("".concat(node, " -> ").concat(neighbor));
                        return true;
                    }
                }
                else if (recursionStack.has(neighbor)) {
                    circular.push("".concat(node, " -> ").concat(neighbor));
                    return true;
                }
            }
            recursionStack.delete(node);
            return false;
        };
        for (var _c = 0, _d = graph.keys(); _c < _d.length; _c++) {
            var node = _d[_c];
            if (!visited.has(node)) {
                detect(node);
            }
        }
        return circular;
    };
    PackageDependencyResolver.prototype.validateDependencies = function (dependencies, installed) {
        var missing = [];
        for (var _i = 0, _a = Object.entries(dependencies); _i < _a.length; _i++) {
            var _b = _a[_i], name_2 = _b[0], range = _b[1];
            var installedVersion = installed.get(name_2);
            if (!installedVersion) {
                missing.push(name_2);
            }
            else if (!PackageVersion_js_1.PackageVersion.satisfies(installedVersion, range)) {
                missing.push("".concat(name_2, " (requires ").concat(range, ", installed ").concat(installedVersion, ")"));
            }
        }
        return { valid: missing.length === 0, missing: missing };
    };
    return PackageDependencyResolver;
}());
exports.PackageDependencyResolver = PackageDependencyResolver;
