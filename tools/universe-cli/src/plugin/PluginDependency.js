"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PluginDependencyResolver = void 0;
var PackageVersion_js_1 = require("../package/PackageVersion.js");
var PluginDependencyResolver = /** @class */ (function () {
    function PluginDependencyResolver() {
    }
    PluginDependencyResolver.prototype.resolve = function (dependencies, installedPlugins) {
        var missing = [];
        for (var _i = 0, _a = Object.entries(dependencies); _i < _a.length; _i++) {
            var _b = _a[_i], name_1 = _b[0], version = _b[1];
            var installedVersion = installedPlugins.get(name_1);
            if (!installedVersion) {
                missing.push(name_1);
            }
            else if (!PackageVersion_js_1.PackageVersion.satisfies(installedVersion, version)) {
                missing.push("".concat(name_1, " (requires ").concat(version, ", installed ").concat(installedVersion, ")"));
            }
        }
        return { valid: missing.length === 0, missing: missing };
    };
    PluginDependencyResolver.prototype.detectCircular = function (dependencies) {
        var graph = new Map();
        var circular = [];
        for (var _i = 0, _a = Object.entries(dependencies); _i < _a.length; _i++) {
            var name_2 = _a[_i][0];
            graph.set(name_2, []);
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
        for (var _b = 0, _c = graph.keys(); _b < _c.length; _b++) {
            var node = _c[_b];
            if (!visited.has(node)) {
                detect(node);
            }
        }
        return circular;
    };
    return PluginDependencyResolver;
}());
exports.PluginDependencyResolver = PluginDependencyResolver;
