"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioSettings = void 0;
var AudioSettings = /** @class */ (function () {
    function AudioSettings() {
        this.masterVolume = 1.0;
        this.musicVolume = 1.0;
        this.sfxVolume = 1.0;
        this.voiceVolume = 1.0;
        this.ambientVolume = 1.0;
        this.uiVolume = 1.0;
        this.sampleRate = 44100;
        this.bufferSize = 2048;
        this.spatialAudioEnabled = true;
        this.hrtfEnabled = false;
        this.voiceChatEnabled = false;
    }
    AudioSettings.prototype.setMasterVolume = function (volume) {
        this.masterVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getMasterVolume = function () {
        return this.masterVolume;
    };
    AudioSettings.prototype.setMusicVolume = function (volume) {
        this.musicVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getMusicVolume = function () {
        return this.musicVolume;
    };
    AudioSettings.prototype.setSFXVolume = function (volume) {
        this.sfxVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getSFXVolume = function () {
        return this.sfxVolume;
    };
    AudioSettings.prototype.setVoiceVolume = function (volume) {
        this.voiceVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getVoiceVolume = function () {
        return this.voiceVolume;
    };
    AudioSettings.prototype.setAmbientVolume = function (volume) {
        this.ambientVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getAmbientVolume = function () {
        return this.ambientVolume;
    };
    AudioSettings.prototype.setUIVolume = function (volume) {
        this.uiVolume = Math.max(0, Math.min(1, volume));
    };
    AudioSettings.prototype.getUIVolume = function () {
        return this.uiVolume;
    };
    AudioSettings.prototype.setSampleRate = function (sampleRate) {
        this.sampleRate = sampleRate;
    };
    AudioSettings.prototype.getSampleRate = function () {
        return this.sampleRate;
    };
    AudioSettings.prototype.setBufferSize = function (bufferSize) {
        this.bufferSize = bufferSize;
    };
    AudioSettings.prototype.getBufferSize = function () {
        return this.bufferSize;
    };
    AudioSettings.prototype.setSpatialAudioEnabled = function (enabled) {
        this.spatialAudioEnabled = enabled;
    };
    AudioSettings.prototype.isSpatialAudioEnabled = function () {
        return this.spatialAudioEnabled;
    };
    AudioSettings.prototype.setHRTFEnabled = function (enabled) {
        this.hrtfEnabled = enabled;
    };
    AudioSettings.prototype.isHRTFEnabled = function () {
        return this.hrtfEnabled;
    };
    AudioSettings.prototype.setVoiceChatEnabled = function (enabled) {
        this.voiceChatEnabled = enabled;
    };
    AudioSettings.prototype.isVoiceChatEnabled = function () {
        return this.voiceChatEnabled;
    };
    AudioSettings.prototype.clone = function () {
        var clone = new AudioSettings();
        clone.masterVolume = this.masterVolume;
        clone.musicVolume = this.musicVolume;
        clone.sfxVolume = this.sfxVolume;
        clone.voiceVolume = this.voiceVolume;
        clone.ambientVolume = this.ambientVolume;
        clone.uiVolume = this.uiVolume;
        clone.sampleRate = this.sampleRate;
        clone.bufferSize = this.bufferSize;
        clone.spatialAudioEnabled = this.spatialAudioEnabled;
        clone.hrtfEnabled = this.hrtfEnabled;
        clone.voiceChatEnabled = this.voiceChatEnabled;
        return clone;
    };
    return AudioSettings;
}());
exports.AudioSettings = AudioSettings;
