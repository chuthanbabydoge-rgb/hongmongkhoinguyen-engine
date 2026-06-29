"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PackageCache = void 0;
var node_fs_1 = require("node:fs");
var node_path_1 = require("node:path");
var PackageCache = /** @class */ (function () {
    function PackageCache(root) {
        this.cacheDir = node_path_1.default.join(root, ".cache", "packages");
        this.ensureCacheDir();
    }
    PackageCache.prototype.ensureCacheDir = function () {
        if (!node_fs_1.default.existsSync(this.cacheDir)) {
            node_fs_1.default.mkdirSync(this.cacheDir, { recursive: true });
        }
    };
    PackageCache.prototype.getCachePath = function (packageName, version) {
        return node_path_1.default.join(this.cacheDir, "".concat(packageName, "@").concat(version));
    };
    PackageCache.prototype.has = function (packageName, version) {
        var cachePath = this.getCachePath(packageName, version);
        return node_fs_1.default.existsSync(cachePath);
    };
    PackageCache.prototype.get = function (packageName, version) {
        var cachePath = this.getCachePath(packageName, version);
        if (!node_fs_1.default.existsSync(cachePath)) {
            return null;
        }
        return node_fs_1.default.readFileSync(cachePath);
    };
    PackageCache.prototype.set = function (packageName, version, data) {
        var cachePath = this.getCachePath(packageName, version);
        node_fs_1.default.writeFileSync(cachePath, data);
    };
    PackageCache.prototype.remove = function (packageName, version) {
        var cachePath = this.getCachePath(packageName, version);
        if (node_fs_1.default.existsSync(cachePath)) {
            node_fs_1.default.unlinkSync(cachePath);
        }
    };
    PackageCache.prototype.clean = function () {
        if (node_fs_1.default.existsSync(this.cacheDir)) {
            node_fs_1.default.rmSync(this.cacheDir, { recursive: true, force: true });
            this.ensureCacheDir();
        }
    };
    PackageCache.prototype.getSize = function () {
        var size = 0;
        if (node_fs_1.default.existsSync(this.cacheDir)) {
            var files = node_fs_1.default.readdirSync(this.cacheDir);
            for (var _i = 0, files_1 = files; _i < files_1.length; _i++) {
                var file = files_1[_i];
                var filePath = node_path_1.default.join(this.cacheDir, file);
                var stats = node_fs_1.default.statSync(filePath);
                size += stats.size;
            }
        }
        return size;
    };
    PackageCache.prototype.list = function () {
        if (!node_fs_1.default.existsSync(this.cacheDir)) {
            return [];
        }
        return node_fs_1.default.readdirSync(this.cacheDir);
    };
    return PackageCache;
}());
exports.PackageCache = PackageCache;
