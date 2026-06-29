"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShaderCache = void 0;
var ShaderCache = /** @class */ (function () {
    function ShaderCache() {
        this.cache = new Map();
    }
    ShaderCache.prototype.add = function (shader, binary) {
        if (binary === void 0) { binary = ""; }
        var entry = {
            shader: shader,
            binary: binary,
            timestamp: Date.now(),
            hits: 0
        };
        this.cache.set(shader.id, entry);
    };
    ShaderCache.prototype.get = function (shaderId) {
        var entry = this.cache.get(shaderId);
        if (entry) {
            entry.hits++;
        }
        return entry;
    };
    ShaderCache.prototype.remove = function (shaderId) {
        return this.cache.delete(shaderId);
    };
    ShaderCache.prototype.clear = function () {
        this.cache.clear();
    };
    ShaderCache.prototype.getStatistics = function () {
        var count = 0;
        var hits = 0;
        for (var _i = 0, _a = this.cache.values(); _i < _a.length; _i++) {
            var entry = _a[_i];
            count++;
            hits += entry.hits;
        }
        return { count: count, hits: hits };
    };
    return ShaderCache;
}());
exports.ShaderCache = ShaderCache;
