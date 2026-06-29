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
exports.AudioBackend = exports.BackendType = void 0;
var AudioDevice_js_1 = require("./AudioDevice.js");
var BackendType;
(function (BackendType) {
    BackendType["Null"] = "null";
    BackendType["OpenAL"] = "openal";
    BackendType["FMOD"] = "fmod";
    BackendType["Wwise"] = "wwise";
    BackendType["WebAudio"] = "webaudio";
    BackendType["OpenSL"] = "opensl";
    BackendType["CoreAudio"] = "coreaudio";
    BackendType["WASAPI"] = "wasapi";
})(BackendType || (exports.BackendType = BackendType = {}));
var AudioBackend = /** @class */ (function () {
    function AudioBackend(type) {
        if (type === void 0) { type = BackendType.Null; }
        this.devices = new Map();
        this.currentInputDevice = null;
        this.currentOutputDevice = null;
        this.type = type;
        this.initialized = false;
    }
    AudioBackend.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0:
                        if (this.initialized) {
                            return [2 /*return*/];
                        }
                        return [4 /*yield*/, this.enumerateDevices()];
                    case 1:
                        _a.sent();
                        this.initialized = true;
                        return [2 /*return*/];
                }
            });
        });
    };
    AudioBackend.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                if (!this.initialized) {
                    return [2 /*return*/];
                }
                this.devices.clear();
                this.currentInputDevice = null;
                this.currentOutputDevice = null;
                this.initialized = false;
                return [2 /*return*/];
            });
        });
    };
    AudioBackend.prototype.isInitialized = function () {
        return this.initialized;
    };
    AudioBackend.prototype.setType = function (type) {
        this.type = type;
    };
    AudioBackend.prototype.getType = function () {
        return this.type;
    };
    AudioBackend.prototype.enumerateDevices = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    AudioBackend.prototype.addDevice = function (device) {
        this.devices.set(device.id, device);
    };
    AudioBackend.prototype.removeDevice = function (id) {
        this.devices.delete(id);
    };
    AudioBackend.prototype.getDevice = function (id) {
        return this.devices.get(id);
    };
    AudioBackend.prototype.getAllDevices = function () {
        return Array.from(this.devices.values());
    };
    AudioBackend.prototype.getInputDevices = function () {
        return Array.from(this.devices.values()).filter(function (d) { return d.type === AudioDevice_js_1.DeviceType.Input; });
    };
    AudioBackend.prototype.getOutputDevices = function () {
        return Array.from(this.devices.values()).filter(function (d) { return d.type === AudioDevice_js_1.DeviceType.Output; });
    };
    AudioBackend.prototype.getDefaultInputDevice = function () {
        return this.getInputDevices().find(function (d) { return d.isDefault(); });
    };
    AudioBackend.prototype.getDefaultOutputDevice = function () {
        return this.getOutputDevices().find(function (d) { return d.isDefault(); });
    };
    AudioBackend.prototype.setInputDevice = function (id) {
        var device = this.devices.get(id);
        if (device && device.type === AudioDevice_js_1.DeviceType.Input) {
            this.currentInputDevice = device;
        }
    };
    AudioBackend.prototype.getInputDevice = function () {
        return this.currentInputDevice;
    };
    AudioBackend.prototype.setOutputDevice = function (id) {
        var device = this.devices.get(id);
        if (device && device.type === AudioDevice_js_1.DeviceType.Output) {
            this.currentOutputDevice = device;
        }
    };
    AudioBackend.prototype.getOutputDevice = function () {
        return this.currentOutputDevice;
    };
    AudioBackend.prototype.clone = function () {
        var clone = new AudioBackend(this.type);
        clone.devices = new Map(this.devices);
        clone.currentInputDevice = this.currentInputDevice;
        clone.currentOutputDevice = this.currentOutputDevice;
        return clone;
    };
    return AudioBackend;
}());
exports.AudioBackend = AudioBackend;
