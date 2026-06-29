"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.VoiceChannel = void 0;
var AudioSource_js_1 = require("./AudioSource.js");
var VoiceChannel = /** @class */ (function () {
    function VoiceChannel(id, userId) {
        this.id = id;
        this.userId = userId;
        this.source = new AudioSource_js_1.AudioSource(id);
        this.volume = 1.0;
        this.muted = false;
        this.connected = false;
    }
    VoiceChannel.prototype.connect = function () {
        this.connected = true;
    };
    VoiceChannel.prototype.disconnect = function () {
        this.connected = false;
        this.source.stop();
    };
    VoiceChannel.prototype.isConnected = function () {
        return this.connected;
    };
    VoiceChannel.prototype.play = function () {
        if (this.connected && !this.muted) {
            this.source.play();
        }
    };
    VoiceChannel.prototype.stop = function () {
        this.source.stop();
    };
    VoiceChannel.prototype.setVolume = function (volume) {
        this.volume = Math.max(0, Math.min(1, volume));
        this.source.setVolume(volume);
    };
    VoiceChannel.prototype.getVolume = function () {
        return this.volume;
    };
    VoiceChannel.prototype.setMuted = function (muted) {
        this.muted = muted;
        this.source.setMute(muted);
    };
    VoiceChannel.prototype.isMuted = function () {
        return this.muted;
    };
    VoiceChannel.prototype.update = function (deltaTime) {
        // Update voice channel
    };
    VoiceChannel.prototype.clone = function () {
        var clone = new VoiceChannel(this.id, this.userId);
        clone.volume = this.volume;
        clone.muted = this.muted;
        clone.connected = this.connected;
        return clone;
    };
    return VoiceChannel;
}());
exports.VoiceChannel = VoiceChannel;
