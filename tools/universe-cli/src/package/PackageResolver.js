"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageResolver = void 0;
var PackageVersion_js_1 = require("./PackageVersion.js");
var PackageResolver = /** @class */ (function () {
    function PackageResolver(registry) {
        this.registry = registry;
    }
    PackageResolver.prototype.resolve = function (packageName, versionRange) {
        var pkg = this.registry.get(packageName);
        if (!pkg) {
            return null;
        }
        if (!versionRange) {
            return pkg;
        }
        if (PackageVersion_js_1.PackageVersion.satisfies(pkg.version, versionRange)) {
            return pkg;
        }
        return null;
    };
    PackageResolver.prototype.resolveLatest = function (packageName) {
        var packages = this.registry.getAll().filter(function (p) { return p.name === packageName; });
        if (packages.length === 0) {
            return null;
        }
        return packages.sort(function (a, b) { return PackageVersion_js_1.PackageVersion.compare(b.version, a.version); })[0];
    };
    PackageResolver.prototype.resolveAll = function (packageName) {
        return this.registry.getAll().filter(function (p) { return p.name === packageName; });
    };
    return PackageResolver;
}());
exports.PackageResolver = PackageResolver;
