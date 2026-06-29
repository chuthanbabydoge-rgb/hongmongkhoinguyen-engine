"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PoseCache = void 0;
var PoseCache = /** @class */ (function () {
    function PoseCache(maxSize) {
        if (maxSize === void 0) { maxSize = 100; }
        this.cache = new Map();
        this.hitCount = 0;
        this.missCount = 0;
        this.maxSize = Math.max(1, maxSize);
    }
    PoseCache.prototype.setMaxSize = function (size) {
        this.maxSize = Math.max(1, size);
        this.evictIfNeeded();
    };
    PoseCache.prototype.getMaxSize = function () {
        return this.maxSize;
    };
    PoseCache.prototype.set = function (key, pose, priority) {
        if (priority === void 0) { priority = 0; }
        var cachedPose = {
            pose: pose.clone(),
            timestamp: Date.now(),
            priority: priority,
            accessCount: 0
        };
        this.cache.set(key, cachedPose);
        this.evictIfNeeded();
    };
    PoseCache.prototype.get = function (key) {
        var cached = this.cache.get(key);
        if (cached) {
            cached.accessCount++;
            cached.timestamp = Date.now();
            this.hitCount++;
            return cached.pose.clone();
        }
        this.missCount++;
        return null;
    };
    PoseCache.prototype.has = function (key) {
        return this.cache.has(key);
    };
    PoseCache.prototype.remove = function (key) {
        this.cache.delete(key);
    };
    PoseCache.prototype.clear = function () {
        this.cache.clear();
        this.hitCount = 0;
        this.missCount = 0;
    };
    PoseCache.prototype.getSize = function () {
        return this.cache.size;
    };
    PoseCache.prototype.getHitCount = function () {
        return this.hitCount;
    };
    PoseCache.prototype.getMissCount = function () {
        return this.missCount;
    };
    PoseCache.prototype.getHitRate = function () {
        var total = this.hitCount + this.missCount;
        return total > 0 ? this.hitCount / total : 0;
    };
    PoseCache.prototype.evictIfNeeded = function () {
        while (this.cache.size > this.maxSize) {
            this.evictLeastRecentlyUsed();
        }
    };
    PoseCache.prototype.evictLeastRecentlyUsed = function () {
        var oldestKey = null;
        var oldestTime = Infinity;
        for (var _i = 0, _a = this.cache.entries(); _i < _a.length; _i++) {
            var entry = _a[_i];
            if (entry[1].timestamp < oldestTime) {
                oldestTime = entry[1].timestamp;
                oldestKey = entry[0];
            }
        }
        if (oldestKey) {
            this.cache.delete(oldestKey);
        }
    };
    PoseCache.prototype.evictLowPriority = function () {
        var entries = Array.from(this.cache.entries());
        entries.sort(function (a, b) { return a[1].priority - b[1].priority; });
        var toRemove = Math.floor(this.cache.size * 0.25);
        for (var i = 0; i < toRemove; i++) {
            this.cache.delete(entries[i][0]);
        }
    };
    PoseCache.prototype.evictStale = function (maxAge) {
        var now = Date.now();
        var staleKeys = [];
        for (var _i = 0, _a = this.cache.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], cached = _b[1];
            if (now - cached.timestamp > maxAge) {
                staleKeys.push(key);
            }
        }
        for (var _c = 0, staleKeys_1 = staleKeys; _c < staleKeys_1.length; _c++) {
            var key = staleKeys_1[_c];
            this.cache.delete(key);
        }
    };
    PoseCache.prototype.getCacheInfo = function () {
        return {
            size: this.cache.size,
            maxSize: this.maxSize,
            hitCount: this.hitCount,
            missCount: this.missCount,
            hitRate: this.getHitRate()
        };
    };
    PoseCache.prototype.clone = function () {
        var clone = new PoseCache(this.maxSize);
        clone.cache = new Map();
        for (var _i = 0, _a = this.cache.entries(); _i < _a.length; _i++) {
            var _b = _a[_i], key = _b[0], value = _b[1];
            clone.cache.set(key, {
                pose: value.pose.clone(),
                timestamp: value.timestamp,
                priority: value.priority,
                accessCount: value.accessCount
            });
        }
        clone.hitCount = this.hitCount;
        clone.missCount = this.missCount;
        return clone;
    };
    return PoseCache;
}());
exports.PoseCache = PoseCache;
