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
exports.PackageRegistry = void 0;
var PackageRegistry = /** @class */ (function () {
    function PackageRegistry() {
        this.packages = new Map();
        this.repositories = [];
    }
    PackageRegistry.prototype.register = function (pkg) {
        this.packages.set(pkg.name, pkg);
    };
    PackageRegistry.prototype.unregister = function (name) {
        return this.packages.delete(name);
    };
    PackageRegistry.prototype.get = function (name) {
        return this.packages.get(name);
    };
    PackageRegistry.prototype.has = function (name) {
        return this.packages.has(name);
    };
    PackageRegistry.prototype.getAll = function () {
        return Array.from(this.packages.values());
    };
    PackageRegistry.prototype.getByType = function (type) {
        return Array.from(this.packages.values()).filter(function (pkg) { return pkg.type === type; });
    };
    PackageRegistry.prototype.search = function (keyword) {
        var lowerKeyword = keyword.toLowerCase();
        return Array.from(this.packages.values()).filter(function (pkg) {
            var _a;
            return pkg.name.toLowerCase().includes(lowerKeyword) ||
                ((_a = pkg.description) === null || _a === void 0 ? void 0 : _a.toLowerCase().includes(lowerKeyword));
        });
    };
    PackageRegistry.prototype.addRepository = function (repository) {
        this.repositories.push(repository);
    };
    PackageRegistry.prototype.getRepositories = function () {
        return __spreadArray([], this.repositories, true);
    };
    PackageRegistry.prototype.clear = function () {
        this.packages.clear();
        this.repositories = [];
    };
    return PackageRegistry;
}());
exports.PackageRegistry = PackageRegistry;
