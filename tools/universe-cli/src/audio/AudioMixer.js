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
exports.AudioMixer = void 0;
var AudioBus_js_1 = require("./AudioBus.js");
var AudioMixer = /** @class */ (function () {
    function AudioMixer(id, name) {
        this.id = id;
        this.name = name;
        this.masterVolume = 1.0;
        this.mute = false;
        this.buses = new Map();
        this.snapshots = new Map();
    }
    AudioMixer.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.addBus(new AudioBus_js_1.AudioBus("master", "Master"));
                this.addBus(new AudioBus_js_1.AudioBus("music", "Music"));
                this.addBus(new AudioBus_js_1.AudioBus("sfx", "SFX"));
                this.addBus(new AudioBus_js_1.AudioBus("voice", "Voice"));
                this.addBus(new AudioBus_js_1.AudioBus("ambient", "Ambient"));
                this.addBus(new AudioBus_js_1.AudioBus("ui", "UI"));
                return [2 /*return*/];
            });
        });
    };
    AudioMixer.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.buses.clear();
                this.snapshots.clear();
                return [2 /*return*/];
            });
        });
    };
    AudioMixer.prototype.addBus = function (bus) {
        this.buses.set(bus.id, bus);
    };
    AudioMixer.prototype.removeBus = function (id) {
        this.buses.delete(id);
    };
    AudioMixer.prototype.getBus = function (id) {
        return this.buses.get(id);
    };
    AudioMixer.prototype.getAllBuses = function () {
        return Array.from(this.buses.values());
    };
    AudioMixer.prototype.setMasterVolume = function (volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
    };
    AudioMixer.prototype.getMasterVolume = function () {
        return this.mute ? 0 : this.masterVolume;
    };
    AudioMixer.prototype.setMute = function (mute) {
        this.mute = mute;
    };
    AudioMixer.prototype.isMuted = function () {
        return this.mute;
    };
    AudioMixer.prototype.createSnapshot = function (name) {
        var snapshot = {
            masterVolume: this.masterVolume,
            mute: this.mute,
            buses: {}
        };
        for (var _i = 0, _a = this.buses; _i < _a.length; _i++) {
            var _b = _a[_i], id = _b[0], bus = _b[1];
            snapshot.buses[id] = {
                volume: bus.volume,
                mute: bus.mute,
                solo: bus.solo
            };
        }
        this.snapshots.set(name, snapshot);
    };
    AudioMixer.prototype.applySnapshot = function (name) {
        var snapshot = this.snapshots.get(name);
        if (snapshot) {
            this.masterVolume = snapshot.masterVolume;
            this.mute = snapshot.mute;
            for (var _i = 0, _a = Object.entries(snapshot.buses); _i < _a.length; _i++) {
                var _b = _a[_i], id = _b[0], busData = _b[1];
                var bus = this.buses.get(id);
                if (bus) {
                    bus.volume = busData.volume;
                    bus.mute = busData.mute;
                    bus.solo = busData.solo;
                }
            }
        }
    };
    AudioMixer.prototype.update = function (deltaTime) {
        for (var _i = 0, _a = this.buses.values(); _i < _a.length; _i++) {
            var bus = _a[_i];
            bus.update(deltaTime);
        }
    };
    AudioMixer.prototype.clone = function () {
        var clone = new AudioMixer(this.id, this.name);
        clone.masterVolume = this.masterVolume;
        clone.mute = this.mute;
        for (var _i = 0, _a = this.buses.values(); _i < _a.length; _i++) {
            var bus = _a[_i];
            clone.addBus(bus.clone());
        }
        return clone;
    };
    return AudioMixer;
}());
exports.AudioMixer = AudioMixer;
