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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioValidator = exports.AudioContext = exports.AudioProfiler = exports.AudioStatistics = exports.AudioSettings = exports.BackendType = exports.AudioBackend = exports.DeviceType = exports.AudioDevice = exports.SerializationFormat = exports.AudioSerializer = exports.AudioLoader = exports.ExportFormat = exports.AudioExporter = exports.ImportFormat = exports.AudioImporter = exports.AudioCache = exports.StreamingBuffer = exports.StreamingAudio = exports.VoiceRecorder = exports.VoiceChannel = exports.VoiceManager = exports.OcclusionProcessor = exports.HRTFProcessor = exports.SpatialAudio = exports.AudioHighPass = exports.AudioLowPass = exports.AudioDistortion = exports.AudioChorus = exports.AudioEcho = exports.AudioReverb = exports.FilterType = exports.AudioFilter = exports.AudioDSP = exports.EffectType = exports.AudioEffect = exports.AudioBus = exports.AudioMixer = exports.AudioFactory = exports.AudioRegistry = exports.AudioManager = exports.ListenerType = exports.AudioListener = exports.AudioSource = exports.AudioClip = exports.AudioState = exports.AudioFormat = exports.AudioType = exports.Audio = exports.AudioSDK = void 0;
exports.AudioLogLevel = exports.AudioLogger = exports.ValidationSeverity = void 0;
var Audio_js_1 = require("./Audio.js");
Object.defineProperty(exports, "Audio", { enumerable: true, get: function () { return Audio_js_1.Audio; } });
Object.defineProperty(exports, "AudioType", { enumerable: true, get: function () { return Audio_js_1.AudioType; } });
Object.defineProperty(exports, "AudioFormat", { enumerable: true, get: function () { return Audio_js_1.AudioFormat; } });
Object.defineProperty(exports, "AudioState", { enumerable: true, get: function () { return Audio_js_1.AudioState; } });
var AudioClip_js_1 = require("./AudioClip.js");
Object.defineProperty(exports, "AudioClip", { enumerable: true, get: function () { return AudioClip_js_1.AudioClip; } });
var AudioSource_js_1 = require("./AudioSource.js");
Object.defineProperty(exports, "AudioSource", { enumerable: true, get: function () { return AudioSource_js_1.AudioSource; } });
var AudioListener_js_1 = require("./AudioListener.js");
Object.defineProperty(exports, "AudioListener", { enumerable: true, get: function () { return AudioListener_js_1.AudioListener; } });
Object.defineProperty(exports, "ListenerType", { enumerable: true, get: function () { return AudioListener_js_1.ListenerType; } });
var AudioManager_js_1 = require("./AudioManager.js");
Object.defineProperty(exports, "AudioManager", { enumerable: true, get: function () { return AudioManager_js_1.AudioManager; } });
var AudioRegistry_js_1 = require("./AudioRegistry.js");
Object.defineProperty(exports, "AudioRegistry", { enumerable: true, get: function () { return AudioRegistry_js_1.AudioRegistry; } });
var AudioFactory_js_1 = require("./AudioFactory.js");
Object.defineProperty(exports, "AudioFactory", { enumerable: true, get: function () { return AudioFactory_js_1.AudioFactory; } });
var AudioMixer_js_1 = require("./AudioMixer.js");
Object.defineProperty(exports, "AudioMixer", { enumerable: true, get: function () { return AudioMixer_js_1.AudioMixer; } });
var AudioBus_js_1 = require("./AudioBus.js");
Object.defineProperty(exports, "AudioBus", { enumerable: true, get: function () { return AudioBus_js_1.AudioBus; } });
var AudioEffect_js_1 = require("./AudioEffect.js");
Object.defineProperty(exports, "AudioEffect", { enumerable: true, get: function () { return AudioEffect_js_1.AudioEffect; } });
Object.defineProperty(exports, "EffectType", { enumerable: true, get: function () { return AudioEffect_js_1.EffectType; } });
var AudioDSP_js_1 = require("./AudioDSP.js");
Object.defineProperty(exports, "AudioDSP", { enumerable: true, get: function () { return AudioDSP_js_1.AudioDSP; } });
var AudioFilter_js_1 = require("./AudioFilter.js");
Object.defineProperty(exports, "AudioFilter", { enumerable: true, get: function () { return AudioFilter_js_1.AudioFilter; } });
Object.defineProperty(exports, "FilterType", { enumerable: true, get: function () { return AudioFilter_js_1.FilterType; } });
var AudioReverb_js_1 = require("./AudioReverb.js");
Object.defineProperty(exports, "AudioReverb", { enumerable: true, get: function () { return AudioReverb_js_1.AudioReverb; } });
var AudioEcho_js_1 = require("./AudioEcho.js");
Object.defineProperty(exports, "AudioEcho", { enumerable: true, get: function () { return AudioEcho_js_1.AudioEcho; } });
var AudioChorus_js_1 = require("./AudioChorus.js");
Object.defineProperty(exports, "AudioChorus", { enumerable: true, get: function () { return AudioChorus_js_1.AudioChorus; } });
var AudioDistortion_js_1 = require("./AudioDistortion.js");
Object.defineProperty(exports, "AudioDistortion", { enumerable: true, get: function () { return AudioDistortion_js_1.AudioDistortion; } });
var AudioLowPass_js_1 = require("./AudioLowPass.js");
Object.defineProperty(exports, "AudioLowPass", { enumerable: true, get: function () { return AudioLowPass_js_1.AudioLowPass; } });
var AudioHighPass_js_1 = require("./AudioHighPass.js");
Object.defineProperty(exports, "AudioHighPass", { enumerable: true, get: function () { return AudioHighPass_js_1.AudioHighPass; } });
var SpatialAudio_js_1 = require("./SpatialAudio.js");
Object.defineProperty(exports, "SpatialAudio", { enumerable: true, get: function () { return SpatialAudio_js_1.SpatialAudio; } });
var HRTFProcessor_js_1 = require("./HRTFProcessor.js");
Object.defineProperty(exports, "HRTFProcessor", { enumerable: true, get: function () { return HRTFProcessor_js_1.HRTFProcessor; } });
var OcclusionProcessor_js_1 = require("./OcclusionProcessor.js");
Object.defineProperty(exports, "OcclusionProcessor", { enumerable: true, get: function () { return OcclusionProcessor_js_1.OcclusionProcessor; } });
var VoiceManager_js_1 = require("./VoiceManager.js");
Object.defineProperty(exports, "VoiceManager", { enumerable: true, get: function () { return VoiceManager_js_1.VoiceManager; } });
var VoiceChannel_js_1 = require("./VoiceChannel.js");
Object.defineProperty(exports, "VoiceChannel", { enumerable: true, get: function () { return VoiceChannel_js_1.VoiceChannel; } });
var VoiceRecorder_js_1 = require("./VoiceRecorder.js");
Object.defineProperty(exports, "VoiceRecorder", { enumerable: true, get: function () { return VoiceRecorder_js_1.VoiceRecorder; } });
var StreamingAudio_js_1 = require("./StreamingAudio.js");
Object.defineProperty(exports, "StreamingAudio", { enumerable: true, get: function () { return StreamingAudio_js_1.StreamingAudio; } });
var StreamingBuffer_js_1 = require("./StreamingBuffer.js");
Object.defineProperty(exports, "StreamingBuffer", { enumerable: true, get: function () { return StreamingBuffer_js_1.StreamingBuffer; } });
var AudioCache_js_1 = require("./AudioCache.js");
Object.defineProperty(exports, "AudioCache", { enumerable: true, get: function () { return AudioCache_js_1.AudioCache; } });
var AudioImporter_js_1 = require("./AudioImporter.js");
Object.defineProperty(exports, "AudioImporter", { enumerable: true, get: function () { return AudioImporter_js_1.AudioImporter; } });
Object.defineProperty(exports, "ImportFormat", { enumerable: true, get: function () { return AudioImporter_js_1.ImportFormat; } });
var AudioExporter_js_1 = require("./AudioExporter.js");
Object.defineProperty(exports, "AudioExporter", { enumerable: true, get: function () { return AudioExporter_js_1.AudioExporter; } });
Object.defineProperty(exports, "ExportFormat", { enumerable: true, get: function () { return AudioExporter_js_1.ExportFormat; } });
var AudioLoader_js_1 = require("./AudioLoader.js");
Object.defineProperty(exports, "AudioLoader", { enumerable: true, get: function () { return AudioLoader_js_1.AudioLoader; } });
var AudioSerializer_js_1 = require("./AudioSerializer.js");
Object.defineProperty(exports, "AudioSerializer", { enumerable: true, get: function () { return AudioSerializer_js_1.AudioSerializer; } });
Object.defineProperty(exports, "SerializationFormat", { enumerable: true, get: function () { return AudioSerializer_js_1.SerializationFormat; } });
var AudioDevice_js_1 = require("./AudioDevice.js");
Object.defineProperty(exports, "AudioDevice", { enumerable: true, get: function () { return AudioDevice_js_1.AudioDevice; } });
Object.defineProperty(exports, "DeviceType", { enumerable: true, get: function () { return AudioDevice_js_1.DeviceType; } });
var AudioBackend_js_1 = require("./AudioBackend.js");
Object.defineProperty(exports, "AudioBackend", { enumerable: true, get: function () { return AudioBackend_js_1.AudioBackend; } });
Object.defineProperty(exports, "BackendType", { enumerable: true, get: function () { return AudioBackend_js_1.BackendType; } });
var AudioSettings_js_1 = require("./AudioSettings.js");
Object.defineProperty(exports, "AudioSettings", { enumerable: true, get: function () { return AudioSettings_js_1.AudioSettings; } });
var AudioStatistics_js_1 = require("./AudioStatistics.js");
Object.defineProperty(exports, "AudioStatistics", { enumerable: true, get: function () { return AudioStatistics_js_1.AudioStatistics; } });
var AudioProfiler_js_1 = require("./AudioProfiler.js");
Object.defineProperty(exports, "AudioProfiler", { enumerable: true, get: function () { return AudioProfiler_js_1.AudioProfiler; } });
var AudioContext_js_1 = require("./AudioContext.js");
Object.defineProperty(exports, "AudioContext", { enumerable: true, get: function () { return AudioContext_js_1.AudioContext; } });
var AudioValidator_js_1 = require("./AudioValidator.js");
Object.defineProperty(exports, "AudioValidator", { enumerable: true, get: function () { return AudioValidator_js_1.AudioValidator; } });
Object.defineProperty(exports, "ValidationSeverity", { enumerable: true, get: function () { return AudioValidator_js_1.ValidationSeverity; } });
var AudioLogger_js_1 = require("./AudioLogger.js");
Object.defineProperty(exports, "AudioLogger", { enumerable: true, get: function () { return AudioLogger_js_1.AudioLogger; } });
Object.defineProperty(exports, "AudioLogLevel", { enumerable: true, get: function () { return AudioLogger_js_1.AudioLogLevel; } });
var AudioSDK = /** @class */ (function () {
    function AudioSDK() {
        this.manager = AudioManager_js_1.AudioManager.getInstance();
        this.logger = new AudioLogger_js_1.AudioLogger();
    }
    AudioSDK.getInstance = function () {
        if (!AudioSDK.instance) {
            AudioSDK.instance = new AudioSDK();
        }
        return AudioSDK.instance;
    };
    AudioSDK.prototype.getManager = function () {
        return this.manager;
    };
    AudioSDK.prototype.getLogger = function () {
        return this.logger;
    };
    AudioSDK.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        this.logger.info("Audio SDK initialized");
                        return [4 /*yield*/, this.manager.initialize()];
                    case 1:
                        _a.sent();
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioSDK.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4 /*yield*/, this.manager.shutdown()];
                    case 1:
                        _a.sent();
                        this.logger.info("Audio SDK shutdown");
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioSDK.prototype.getVersion = function () {
        return "1.0.0";
    };
    return AudioSDK;
}());
exports.AudioSDK = AudioSDK;
