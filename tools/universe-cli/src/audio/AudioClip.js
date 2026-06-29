"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioClip = void 0;
var AudioClip = /** @class */ (function () {
    function AudioClip(id, name, type, format, duration, sampleRate, channels) {
        if (sampleRate === void 0) { sampleRate = 44100; }
        if (channels === void 0) { channels = 2; }
        this.id = id;
        this.name = name;
        this.type = type;
        this.format = format;
        this.duration = duration;
        this.sampleRate = sampleRate;
        this.channels = channels;
        this.bitrate = 0;
        this.data = null;
        this.streaming = false;
        this.compressed = false;
        this.loaded = false;
    }
    AudioClip.prototype.load = function (data) {
        this.data = data;
        this.loaded = true;
    };
    AudioClip.prototype.unload = function () {
        this.data = null;
        this.loaded = false;
    };
    AudioClip.prototype.isLoaded = function () {
        return this.loaded;
    };
    AudioClip.prototype.getSize = function () {
        return this.data ? this.data.byteLength : 0;
    };
    AudioClip.prototype.setStreaming = function (streaming) {
        this.streaming = streaming;
    };
    AudioClip.prototype.setCompressed = function (compressed) {
        this.compressed = compressed;
    };
    AudioClip.prototype.setBitrate = function (bitrate) {
        this.bitrate = bitrate;
    };
    AudioClip.prototype.clone = function () {
        var clone = new AudioClip(this.id, this.name, this.type, this.format, this.duration, this.sampleRate, this.channels);
        clone.bitrate = this.bitrate;
        clone.streaming = this.streaming;
        clone.compressed = this.compressed;
        if (this.data) {
            clone.data = this.data.slice(0);
            clone.loaded = true;
        }
        return clone;
    };
    return AudioClip;
}());
exports.AudioClip = AudioClip;
