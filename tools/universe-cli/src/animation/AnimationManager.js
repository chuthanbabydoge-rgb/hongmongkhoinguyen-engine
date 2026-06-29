"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationManager = void 0;
var AnimationClipLibrary_js_1 = require("./AnimationClipLibrary.js");
var AnimationRegistry_js_1 = require("./AnimationRegistry.js");
var AnimationLoader_js_1 = require("./AnimationLoader.js");
var AnimationExporter_js_1 = require("./AnimationExporter.js");
var AnimationStreaming_js_1 = require("./AnimationStreaming.js");
var AnimationCompression_js_1 = require("./AnimationCompression.js");
var AnimationManager = /** @class */ (function () {
    function AnimationManager() {
        this.library = new AnimationClipLibrary_js_1.AnimationClipLibrary();
        this.registry = AnimationRegistry_js_1.AnimationRegistry.getInstance();
        this.loader = new AnimationLoader_js_1.AnimationLoader(this.library);
        this.exporter = new AnimationExporter_js_1.AnimationExporter();
        this.streaming = new AnimationStreaming_js_1.AnimationStreaming(this.library);
        this.compression = new AnimationCompression_js_1.AnimationCompression();
    }
    AnimationManager.getInstance = function () {
        if (!AnimationManager.instance) {
            AnimationManager.instance = new AnimationManager();
        }
        return AnimationManager.instance;
    };
    AnimationManager.prototype.getLibrary = function () {
        return this.library;
    };
    AnimationManager.prototype.getRegistry = function () {
        return this.registry;
    };
    AnimationManager.prototype.getLoader = function () {
        return this.loader;
    };
    AnimationManager.prototype.getExporter = function () {
        return this.exporter;
    };
    AnimationManager.prototype.getStreaming = function () {
        return this.streaming;
    };
    AnimationManager.prototype.getCompression = function () {
        return this.compression;
    };
    AnimationManager.prototype.loadAnimation = function (filePath) {
        return __awaiter(this, void 0, void 0, function () {
            var clip;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.loader.load(filePath)];
                    case 1:
                        clip = _a.sent();
                        if (clip) {
                            this.registry.registerClip(clip);
                        }
                        return [2 /*return*/, clip];
                }
            });
        });
    };
    AnimationManager.prototype.loadAnimationSync = function (filePath) {
        var clip = this.loader.loadSync(filePath);
        if (clip) {
            this.registry.registerClip(clip);
        }
        return clip;
    };
    AnimationManager.prototype.exportAnimation = function (clip, filePath, format) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.exporter.setFormat(format);
                        return [4 /*yield*/, this.exporter.export(clip, filePath)];
                    case 1: return [2 /*return*/, _a.sent()];
                }
            });
        });
    };
    AnimationManager.prototype.exportAnimationSync = function (clip, filePath, format) {
        this.exporter.setFormat(format);
        return this.exporter.exportSync(clip, filePath);
    };
    AnimationManager.prototype.compressAnimation = function (clip) {
        return this.compression.compress(clip);
    };
    AnimationManager.prototype.preloadAnimation = function (clipId) {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.streaming.loadClip(clipId)];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AnimationManager.prototype.preloadAnimationSync = function (clipId) {
        this.streaming.preloadClip(clipId);
    };
    AnimationManager.prototype.getAnimation = function (clipId) {
        return this.streaming.getClip(clipId) || this.library.getClip(clipId) || null;
    };
    AnimationManager.prototype.unloadAnimation = function (clipId) {
        this.streaming.unloadClip(clipId);
    };
    AnimationManager.prototype.clearCache = function () {
        this.streaming.clearCache();
    };
    AnimationManager.prototype.getCacheInfo = function () {
        return this.streaming.getCacheInfo();
    };
    AnimationManager.prototype.getStatistics = function () {
        var registryStats = this.registry.getStatistics();
        var cacheInfo = this.streaming.getCacheInfo();
        return __assign(__assign({}, registryStats), { cacheSize: cacheInfo.size, cacheMaxSize: cacheInfo.maxSize, loadingCount: cacheInfo.loading });
    };
    AnimationManager.prototype.shutdown = function () {
        this.streaming.clearCache();
        this.loader.clearCache();
    };
    return AnimationManager;
}());
exports.AnimationManager = AnimationManager;
