"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioCache = void 0;
var AudioCache = /** @class */ (function () {
    function AudioCache(maxSize) {
        if (maxSize === void 0) { maxSize = 100 * 1024 * 1024; }
        this.cache = new Map();
        this.maxSize = maxSize;
        this.currentSize = 0;
        this.enabled = true;
    }
    AudioCache.prototype.setMaxSize = function (size) {
        this.maxSize = size;
        this.evictIfNeeded();
    };
    AudioCache.prototype.getMaxSize = function () {
        return this.maxSize;
    };
    AudioCache.prototype.getCurrentSize = function () {
        return this.currentSize;
    };
    AudioCache.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AudioCache.prototype.isEnabled = function () {
        return this.enabled;
    };
    AudioCache.prototype.add = function (clip) {
        if (!this.enabled) {
            return;
        }
        var existing = this.cache.get(clip.id);
        if (existing) {
            this.currentSize -= existing.getSize();
        }
        this.cache.set(clip.id, clip);
        this.currentSize += clip.getSize();
        this.evictIfNeeded();
    };
    AudioCache.prototype.get = function (id) {
        return this.cache.get(id);
    };
    AudioCache.prototype.remove = function (id) {
        var clip = this.cache.get(id);
        if (clip) {
            this.currentSize -= clip.getSize();
            this.cache.delete(id);
        }
    };
    AudioCache.prototype.clear = function () {
        this.cache.clear();
        this.currentSize = 0;
    };
    AudioCache.prototype.has = function (id) {
        return this.cache.has(id);
    };
    AudioCache.prototype.size = function () {
        return this.cache.size;
    };
    AudioCache.prototype.getUsage = function () {
        return this.currentSize / this.maxSize;
    };
    AudioCache.prototype.evictIfNeeded = function () {
        while (this.currentSize > this.maxSize && this.cache.size > 0) {
            var firstKey = this.cache.keys().next().value;
            if (firstKey) {
                var clip = this.cache.get(firstKey);
                if (clip) {
                    this.currentSize -= clip.getSize();
                }
                this.cache.delete(firstKey);
            }
        }
    };
    AudioCache.prototype.clone = function () {
        var clone = new AudioCache(this.maxSize);
        clone.enabled = this.enabled;
        return clone;
    };
    return AudioCache;
}());
exports.AudioCache = AudioCache;
