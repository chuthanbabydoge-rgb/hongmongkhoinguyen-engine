"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AssetCacheManager = void 0;
var AssetCacheManager = /** @class */ (function () {
    function AssetCacheManager() {
        this.cache = new Map();
    }
    AssetCacheManager.prototype.store = function (key, data) {
        this.cache.set(key, {
            key: key,
            data: data,
            timestamp: Date.now()
        });
    };
    AssetCacheManager.prototype.restore = function (key) {
        var entry = this.cache.get(key);
        return entry === null || entry === void 0 ? void 0 : entry.data;
    };
    AssetCacheManager.prototype.exists = function (key) {
        return this.cache.has(key);
    };
    AssetCacheManager.prototype.clear = function () {
        this.cache.clear();
    };
    AssetCacheManager.prototype.remove = function (key) {
        this.cache.delete(key);
    };
    AssetCacheManager.prototype.size = function () {
        return this.cache.size;
    };
    return AssetCacheManager;
}());
exports.AssetCacheManager = AssetCacheManager;
