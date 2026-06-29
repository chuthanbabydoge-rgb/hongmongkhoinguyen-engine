"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TextureCache = void 0;
var TextureCache = /** @class */ (function () {
    function TextureCache() {
        this.cache = new Map();
        this.maxSize = 100;
        this.memoryLimit = 512; // MB
    }
    TextureCache.prototype.add = function (texture) {
        var entry = {
            texture: texture,
            lastAccess: Date.now(),
            accessCount: 1,
            size: this.calculateSize(texture)
        };
        this.cache.set(texture.id, entry);
        this.evictIfNeeded();
    };
    TextureCache.prototype.get = function (textureId) {
        var entry = this.cache.get(textureId);
        if (entry) {
            entry.lastAccess = Date.now();
            entry.accessCount++;
            return entry.texture;
        }
        return undefined;
    };
    TextureCache.prototype.unload = function (textureId) {
        return this.cache.delete(textureId);
    };
    TextureCache.prototype.evict = function () {
        var entries = Array.from(this.cache.entries());
        entries.sort(function (a, b) { return a[1].lastAccess - b[1].lastAccess; });
        while (this.shouldEvict() && entries.length > 0) {
            var id = entries.shift()[0];
            this.cache.delete(id);
        }
    };
    TextureCache.prototype.clean = function () {
        this.evict();
    };
    TextureCache.prototype.getStatistics = function () {
        var count = 0;
        var size = 0;
        for (var _i = 0, _a = this.cache.values(); _i < _a.length; _i++) {
            var entry = _a[_i];
            count++;
            size += entry.size;
        }
        return { count: count, size: size };
    };
    TextureCache.prototype.setMaxSize = function (size) {
        this.maxSize = size;
    };
    TextureCache.prototype.setMemoryLimit = function (limit) {
        this.memoryLimit = limit;
    };
    TextureCache.prototype.clear = function () {
        this.cache.clear();
    };
    TextureCache.prototype.calculateSize = function (texture) {
        return (texture.width * texture.height * 4) / (1024 * 1024); // Approximate MB
    };
    TextureCache.prototype.shouldEvict = function () {
        var stats = this.getStatistics();
        return stats.count > this.maxSize || stats.size > this.memoryLimit;
    };
    TextureCache.prototype.evictIfNeeded = function () {
        if (this.shouldEvict()) {
            this.evict();
        }
    };
    return TextureCache;
}());
exports.TextureCache = TextureCache;
