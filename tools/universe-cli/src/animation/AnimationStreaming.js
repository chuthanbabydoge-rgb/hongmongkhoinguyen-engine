"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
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
exports.AnimationStreaming = exports.StreamingMode = void 0;
var StreamingMode;
(function (StreamingMode) {
    StreamingMode["BackgroundLoading"] = "background_loading";
    StreamingMode["LODAnimation"] = "lod_animation";
    StreamingMode["MemoryCache"] = "memory_cache";
    StreamingMode["AsyncStreaming"] = "async_streaming";
})(StreamingMode || (exports.StreamingMode = StreamingMode = {}));
var AnimationStreaming = /** @class */ (function () {
    function AnimationStreaming(library, mode) {
        if (mode === void 0) { mode = StreamingMode.BackgroundLoading; }
        this.cache = new Map();
        this.loadingQueue = [];
        this.loadedClips = new Set();
        this.library = library;
        this.mode = mode;
        this.maxCacheSize = 50;
    }
    AnimationStreaming.prototype.setMode = function (mode) {
        this.mode = mode;
    };
    AnimationStreaming.prototype.getMode = function () {
        return this.mode;
    };
    AnimationStreaming.prototype.setLibrary = function (library) {
        this.library = library;
    };
    AnimationStreaming.prototype.getLibrary = function () {
        return this.library;
    };
    AnimationStreaming.prototype.setMaxCacheSize = function (size) {
        this.maxCacheSize = Math.max(1, size);
    };
    AnimationStreaming.prototype.getMaxCacheSize = function () {
        return this.maxCacheSize;
    };
    AnimationStreaming.prototype.loadClip = function (clipId) {
        return __awaiter(this, void 0, void 0, function () {
            var clip;
            return __generator(this, function (_a) {
                if (this.cache.has(clipId)) {
                    return [2 /*return*/, this.cache.get(clipId) || null];
                }
                if (this.loadedClips.has(clipId)) {
                    clip = this.library.getClip(clipId);
                    if (clip) {
                        this.cache.set(clipId, clip);
                        this.evictIfNeeded();
                        return [2 /*return*/, clip];
                    }
                }
                return [2 /*return*/, this.loadClipAsync(clipId)];
            });
        });
    };
    AnimationStreaming.prototype.loadClipAsync = function (clipId) {
        return __awaiter(this, void 0, void 0, function () {
            var _this = this;
            return __generator(this, function (_a) {
                return [2 /*return*/, new Promise(function (resolve) {
                        _this.loadingQueue.push(clipId);
                        setTimeout(function () {
                            var clip = _this.library.getClip(clipId);
                            if (clip) {
                                _this.cache.set(clipId, clip);
                                _this.loadedClips.add(clipId);
                                _this.evictIfNeeded();
                            }
                            _this.loadingQueue = _this.loadingQueue.filter(function (id) { return id !== clipId; });
                            resolve(clip || null);
                        }, 100);
                    })];
            });
        });
    };
    AnimationStreaming.prototype.unloadClip = function (clipId) {
        this.cache.delete(clipId);
        this.loadedClips.delete(clipId);
    };
    AnimationStreaming.prototype.preloadClip = function (clipId) {
        if (!this.loadedClips.has(clipId) && !this.loadingQueue.includes(clipId)) {
            this.loadClip(clipId);
        }
    };
    AnimationStreaming.prototype.preloadClips = function (clipIds) {
        for (var _i = 0, clipIds_1 = clipIds; _i < clipIds_1.length; _i++) {
            var clipId = clipIds_1[_i];
            this.preloadClip(clipId);
        }
    };
    AnimationStreaming.prototype.getClip = function (clipId) {
        return this.cache.get(clipId) || null;
    };
    AnimationStreaming.prototype.isClipLoaded = function (clipId) {
        return this.cache.has(clipId);
    };
    AnimationStreaming.prototype.isClipLoading = function (clipId) {
        return this.loadingQueue.includes(clipId);
    };
    AnimationStreaming.prototype.getLoadingQueue = function () {
        return __spreadArray([], this.loadingQueue, true);
    };
    AnimationStreaming.prototype.getCacheSize = function () {
        return this.cache.size;
    };
    AnimationStreaming.prototype.clearCache = function () {
        this.cache.clear();
    };
    AnimationStreaming.prototype.evictIfNeeded = function () {
        while (this.cache.size > this.maxCacheSize) {
            var firstKey = this.cache.keys().next().value;
            if (firstKey) {
                this.cache.delete(firstKey);
            }
        }
    };
    AnimationStreaming.prototype.getLoadedClips = function () {
        return Array.from(this.cache.values());
    };
    AnimationStreaming.prototype.getCacheInfo = function () {
        return {
            size: this.cache.size,
            maxSize: this.maxCacheSize,
            loading: this.loadingQueue.length
        };
    };
    AnimationStreaming.prototype.clone = function () {
        var clone = new AnimationStreaming(this.library, this.mode);
        clone.maxCacheSize = this.maxCacheSize;
        clone.cache = new Map(this.cache);
        clone.loadingQueue = __spreadArray([], this.loadingQueue, true);
        clone.loadedClips = new Set(this.loadedClips);
        return clone;
    };
    return AnimationStreaming;
}());
exports.AnimationStreaming = AnimationStreaming;
