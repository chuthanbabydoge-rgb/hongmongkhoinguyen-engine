"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Audio = exports.AudioFormat = exports.AudioState = exports.AudioType = void 0;
var AudioType;
(function (AudioType) {
    AudioType["Music"] = "music";
    AudioType["SFX"] = "sfx";
    AudioType["Voice"] = "voice";
    AudioType["Ambient"] = "ambient";
    AudioType["UI"] = "ui";
    AudioType["Dialogue"] = "dialogue";
    AudioType["Cutscene"] = "cutscene";
    AudioType["Streaming"] = "streaming";
    AudioType["Custom"] = "custom";
})(AudioType || (exports.AudioType = AudioType = {}));
var AudioState;
(function (AudioState) {
    AudioState["Stopped"] = "stopped";
    AudioState["Playing"] = "playing";
    AudioState["Paused"] = "paused";
    AudioState["Loading"] = "loading";
    AudioState["Error"] = "error";
})(AudioState || (exports.AudioState = AudioState = {}));
var AudioFormat;
(function (AudioFormat) {
    AudioFormat["WAV"] = "wav";
    AudioFormat["MP3"] = "mp3";
    AudioFormat["OGG"] = "ogg";
    AudioFormat["FLAC"] = "flac";
    AudioFormat["AAC"] = "aac";
    AudioFormat["PCM"] = "pcm";
    AudioFormat["Streaming"] = "streaming";
    AudioFormat["Compressed"] = "compressed";
})(AudioFormat || (exports.AudioFormat = AudioFormat = {}));
var Audio = /** @class */ (function () {
    function Audio(id, name, type, format, duration) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.format = format;
        this.duration = duration;
        this.state = AudioState.Stopped;
        this.volume = 1.0;
        this.pitch = 1.0;
        this.loop = false;
        this.priority = 0;
        this.spatial = false;
    }
    Audio.prototype.play = function () {
        this.state = AudioState.Playing;
    };
    Audio.prototype.pause = function () {
        this.state = AudioState.Paused;
    };
    Audio.prototype.resume = function () {
        if (this.state === AudioState.Paused) {
            this.state = AudioState.Playing;
        }
    };
    Audio.prototype.stop = function () {
        this.state = AudioState.Stopped;
    };
    Audio.prototype.setVolume = function (volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    };
    Audio.prototype.setPitch = function (pitch) {
        this.pitch = Math.max(0.1, Math.min(2, pitch));
    };
    Audio.prototype.setLoop = function (loop) {
        this.loop = loop;
    };
    Audio.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    Audio.prototype.setSpatial = function (spatial) {
        this.spatial = spatial;
    };
    Audio.prototype.clone = function () {
        var clone = new Audio(this.id, this.name, this.type, this.format, this.duration);
        clone.volume = this.volume;
        clone.pitch = this.pitch;
        clone.loop = this.loop;
        clone.priority = this.priority;
        clone.spatial = this.spatial;
        return clone;
    };
    return Audio;
}());
exports.Audio = Audio;
