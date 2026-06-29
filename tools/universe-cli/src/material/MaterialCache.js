"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MaterialCache = void 0;
var MaterialCache = /** @class */ (function () {
    function MaterialCache() {
        this.cache = new Map();
        this.accessCount = new Map();
        this.lastAccess = new Map();
    }
    MaterialCache.prototype.add = function (material) {
        this.cache.set(material.id, material);
        this.accessCount.set(material.id, 0);
        this.lastAccess.set(material.id, Date.now());
    };
    MaterialCache.prototype.get = function (materialId) {
        var material = this.cache.get(materialId);
        if (material) {
            this.accessCount.set(materialId, (this.accessCount.get(materialId) || 0) + 1);
            this.lastAccess.set(materialId, Date.now());
        }
        return material;
    };
    MaterialCache.prototype.remove = function (materialId) {
        this.accessCount.delete(materialId);
        this.lastAccess.delete(materialId);
        return this.cache.delete(materialId);
    };
    MaterialCache.prototype.has = function (materialId) {
        return this.cache.has(materialId);
    };
    MaterialCache.prototype.clear = function () {
        this.cache.clear();
        this.accessCount.clear();
        this.lastAccess.clear();
    };
    MaterialCache.prototype.size = function () {
        return this.cache.size;
    };
    MaterialCache.prototype.getAccessCount = function (materialId) {
        return this.accessCount.get(materialId) || 0;
    };
    MaterialCache.prototype.getLastAccess = function (materialId) {
        return this.lastAccess.get(materialId) || 0;
    };
    MaterialCache.prototype.getStatistics = function () {
        var totalAccess = 0;
        for (var _i = 0, _a = this.accessCount.values(); _i < _a.length; _i++) {
            var count = _a[_i];
            totalAccess += count;
        }
        return {
            size: this.cache.size,
            totalAccess: totalAccess
        };
    };
    MaterialCache.prototype.evictLRU = function (count) {
        if (count === void 0) { count = 1; }
        var sorted = Array.from(this.lastAccess.entries())
            .sort(function (a, b) { return a[1] - b[1]; })
            .slice(0, count);
        var evicted = 0;
        for (var _i = 0, sorted_1 = sorted; _i < sorted_1.length; _i++) {
            var materialId = sorted_1[_i][0];
            if (this.remove(materialId)) {
                evicted++;
            }
        }
        return evicted;
    };
    return MaterialCache;
}());
exports.MaterialCache = MaterialCache;
