"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.AudioManager = void 0;
var events_1 = require("events");
var AudioSource_js_1 = require("./AudioSource.js");
var AudioListener_js_1 = require("./AudioListener.js");
var AudioMixer_js_1 = require("./AudioMixer.js");
var AudioRegistry_js_1 = require("./AudioRegistry.js");
var AudioSettings_js_1 = require("./AudioSettings.js");
var AudioStatistics_js_1 = require("./AudioStatistics.js");
var AudioLogger_js_1 = require("./AudioLogger.js");
var AudioManager = /** @class */ (function (_super) {
    __extends(AudioManager, _super);
    function AudioManager() {
        var _this = _super.call(this) || this;
        _this.sources = new Map();
        _this.audioListeners = new Map();
        _this.initialized = false;
        _this.registry = AudioRegistry_js_1.AudioRegistry.getInstance();
        _this.mixer = new AudioMixer_js_1.AudioMixer("default", "Default Mixer");
        _this.settings = new AudioSettings_js_1.AudioSettings();
        _this.statistics = new AudioStatistics_js_1.AudioStatistics();
        _this.logger = new AudioLogger_js_1.AudioLogger();
        return _this;
    }
    AudioManager.getInstance = function () {
        if (!AudioManager.instance) {
            AudioManager.instance = new AudioManager();
        }
        return AudioManager.instance;
    };
    AudioManager.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.initialized) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Initializing Audio Manager");
                        return [4 /*yield*/, this.mixer.initialize()];
                    case 1:
                        _a.sent();
                        this.initialized = true;
                        this.emit("initialized");
                        this.logger.info("Audio Manager initialized");
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioManager.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            var _i, _a, source;
            return __generator(this, function (_b) {
                switch (_b.label) {
                    case 0:
                        if (!this.initialized) {
                            return [2 /*return*/];
                        }
                        this.logger.info("Shutting down Audio Manager");
                        for (_i = 0, _a = this.sources.values(); _i < _a.length; _i++) {
                            source = _a[_i];
                            source.stop();
                        }
                        this.sources.clear();
                        this.audioListeners.clear();
                        return [4 /*yield*/, this.mixer.shutdown()];
                    case 1:
                        _b.sent();
                        this.initialized = false;
                        this.emit("shutdown");
                        this.logger.info("Audio Manager shutdown");
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioManager.prototype.createSource = function (id) {
        var source = new AudioSource_js_1.AudioSource(id);
        this.sources.set(id, source);
        this.statistics.incrementSourceCount();
        this.emit("sourceCreated", source);
        return source;
    };
    AudioManager.prototype.destroySource = function (id) {
        var source = this.sources.get(id);
        if (source) {
            source.stop();
            this.sources.delete(id);
            this.statistics.decrementSourceCount();
            this.emit("sourceDestroyed", source);
        }
    };
    AudioManager.prototype.getSource = function (id) {
        return this.sources.get(id);
    };
    AudioManager.prototype.getAllSources = function () {
        return Array.from(this.sources.values());
    };
    AudioManager.prototype.createListener = function (id, type) {
        if (type === void 0) { type = "main"; }
        var listener = new AudioListener_js_1.AudioListener(id, type);
        this.audioListeners.set(id, listener);
        this.statistics.incrementListenerCount();
        this.emit("listenerCreated", listener);
        return listener;
    };
    AudioManager.prototype.destroyListener = function (id) {
        var listener = this.audioListeners.get(id);
        if (listener) {
            this.audioListeners.delete(id);
            this.statistics.decrementListenerCount();
            this.emit("listenerDestroyed", listener);
        }
    };
    AudioManager.prototype.getListener = function (id) {
        return this.audioListeners.get(id);
    };
    AudioManager.prototype.getAllListeners = function () {
        return Array.from(this.audioListeners.values());
    };
    AudioManager.prototype.getMainListener = function () {
        return this.audioListeners.get("main");
    };
    AudioManager.prototype.playClip = function (clipId, sourceId) {
        var clip = this.registry.getClip(clipId);
        var source = this.sources.get(sourceId);
        if (clip && source) {
            source.setClip(clip);
            source.play();
            this.statistics.incrementPlayCount();
            this.emit("clipPlayed", clip, source);
            return true;
        }
        return false;
    };
    AudioManager.prototype.stopClip = function (sourceId) {
        var source = this.sources.get(sourceId);
        if (source) {
            source.stop();
            this.emit("clipStopped", source);
        }
    };
    AudioManager.prototype.pauseClip = function (sourceId) {
        var source = this.sources.get(sourceId);
        if (source) {
            source.pause();
            this.emit("clipPaused", source);
        }
    };
    AudioManager.prototype.resumeClip = function (sourceId) {
        var source = this.sources.get(sourceId);
        if (source) {
            source.resume();
            this.emit("clipResumed", source);
        }
    };
    AudioManager.prototype.setMasterVolume = function (volume) {
        this.settings.setMasterVolume(volume);
        this.mixer.setMasterVolume(volume);
        this.emit("masterVolumeChanged", volume);
    };
    AudioManager.prototype.getMasterVolume = function () {
        return this.settings.getMasterVolume();
    };
    AudioManager.prototype.mute = function () {
        this.mixer.setMute(true);
        this.emit("muted");
    };
    AudioManager.prototype.unmute = function () {
        this.mixer.setMute(false);
        this.emit("unmuted");
    };
    AudioManager.prototype.isMuted = function () {
        return this.mixer.isMuted();
    };
    AudioManager.prototype.getMixer = function () {
        return this.mixer;
    };
    AudioManager.prototype.getRegistry = function () {
        return this.registry;
    };
    AudioManager.prototype.getSettings = function () {
        return this.settings;
    };
    AudioManager.prototype.getStatistics = function () {
        return this.statistics;
    };
    AudioManager.prototype.getLogger = function () {
        return this.logger;
    };
    AudioManager.prototype.isInitialized = function () {
        return this.initialized;
    };
    AudioManager.prototype.update = function (deltaTime) {
        if (!this.initialized) {
            return;
        }
        this.mixer.update(deltaTime);
        this.statistics.update(deltaTime);
    };
    return AudioManager;
}(events_1.EventEmitter));
exports.AudioManager = AudioManager;
