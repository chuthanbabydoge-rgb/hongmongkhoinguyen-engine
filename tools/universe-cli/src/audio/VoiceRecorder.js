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
exports.VoiceRecorder = void 0;
var VoiceRecorder = /** @class */ (function () {
    function VoiceRecorder() {
        this.recording = false;
        this.sampleRate = 44100;
        this.channels = 1;
        this.bufferSize = 4096;
        this.noiseGateThreshold = 0.01;
        this.noiseGateEnabled = true;
    }
    VoiceRecorder.prototype.initialize = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                return [2 /*return*/];
            });
        });
    };
    VoiceRecorder.prototype.shutdown = function () {
        return __awaiter(this, void 0, void 0, function () {
            return __generator(this, function (_a) {
                this.stop();
                return [2 /*return*/];
            });
        });
    };
    VoiceRecorder.prototype.start = function () {
        this.recording = true;
    };
    VoiceRecorder.prototype.stop = function () {
        this.recording = false;
    };
    VoiceRecorder.prototype.isRecording = function () {
        return this.recording;
    };
    VoiceRecorder.prototype.setSampleRate = function (sampleRate) {
        this.sampleRate = sampleRate;
    };
    VoiceRecorder.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    VoiceRecorder.prototype.setChannels = function (channels) {
        this.channels = channels;
    };
    VoiceRecorder.prototype.getChannels = function () {
        return this.channels;
    };
    VoiceRecorder.prototype.setBufferSize = function (bufferSize) {
        this.bufferSize = bufferSize;
    };
    VoiceRecorder.prototype.getBufferSize = function () {
        return this.bufferSize;
    };
    VoiceRecorder.prototype.setNoiseGateThreshold = function (threshold) {
        this.noiseGateThreshold = Math.max(0, Math.min(1, threshold));
    };
    VoiceRecorder.prototype.getNoiseGateThreshold = function () {
        return this.noiseGateThreshold;
    };
    VoiceRecorder.prototype.setNoiseGateEnabled = function (enabled) {
        this.noiseGateEnabled = enabled;
    };
    VoiceRecorder.prototype.isNoiseGateEnabled = function () {
        return this.noiseGateEnabled;
    };
    VoiceRecorder.prototype.processAudio = function (data) {
        if (this.noiseGateEnabled) {
            return this.applyNoiseGate(data);
        }
        return data;
    };
    VoiceRecorder.prototype.applyNoiseGate = function (data) {
        var output = new Float32Array(data.length);
        for (var i = 0; i < data.length; i++) {
            if (Math.abs(data[i]) > this.noiseGateThreshold) {
                output[i] = data[i];
            }
            else {
                output[i] = 0;
            }
        }
        return output;
    };
    VoiceRecorder.prototype.update = function (deltaTime) {
        // Update recorder
    };
    VoiceRecorder.prototype.clone = function () {
        var clone = new VoiceRecorder();
        clone.sampleRate = this.sampleRate;
        clone.channels = this.channels;
        clone.bufferSize = this.bufferSize;
        clone.noiseGateThreshold = this.noiseGateThreshold;
        clone.noiseGateEnabled = this.noiseGateEnabled;
        return clone;
    };
    return VoiceRecorder;
}());
exports.VoiceRecorder = VoiceRecorder;
