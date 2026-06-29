"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioFactory = void 0;
var Audio_js_1 = require("./Audio.js");
var AudioClip_js_1 = require("./AudioClip.js");
var AudioSource_js_1 = require("./AudioSource.js");
var AudioListener_js_1 = require("./AudioListener.js");
var AudioMixer_js_1 = require("./AudioMixer.js");
var AudioBus_js_1 = require("./AudioBus.js");
var AudioEffect_js_1 = require("./AudioEffect.js");
var AudioFactory = /** @class */ (function () {
    function AudioFactory() {
    }
    AudioFactory.createAudio = function (id, name, type, format, duration) {
        return new Audio_js_1.Audio(id, name, type, format, duration);
    };
    AudioFactory.createAudioClip = function (id, name, type, format, duration, sampleRate, channels) {
        if (sampleRate === void 0) { sampleRate = 44100; }
        if (channels === void 0) { channels = 2; }
        return new AudioClip_js_1.AudioClip(id, name, type, format, duration, sampleRate, channels);
    };
    AudioFactory.createAudioSource = function (id) {
        return new AudioSource_js_1.AudioSource(id);
    };
    AudioFactory.createAudioListener = function (id, type) {
        if (type === void 0) { type = AudioListener_js_1.ListenerType.Main; }
        return new AudioListener_js_1.AudioListener(id, type);
    };
    AudioFactory.createAudioMixer = function (id, name) {
        return new AudioMixer_js_1.AudioMixer(id, name);
    };
    AudioFactory.createAudioBus = function (id, name) {
        return new AudioBus_js_1.AudioBus(id, name);
    };
    AudioFactory.createAudioEffect = function (type) {
        return new AudioEffect_js_1.AudioEffect(type);
    };
    AudioFactory.createAudioEffectByType = function (type) {
        return new AudioEffect_js_1.AudioEffect(type);
    };
    AudioFactory.createDefaultAudioClip = function (name) {
        return new AudioClip_js_1.AudioClip("default_" + name, name, Audio_js_1.AudioType.SFX, Audio_js_1.AudioFormat.WAV, 1.0, 44100, 2);
    };
    AudioFactory.createDefaultAudioSource = function () {
        return new AudioSource_js_1.AudioSource("default_source");
    };
    AudioFactory.createDefaultAudioListener = function () {
        return new AudioListener_js_1.AudioListener("main", AudioListener_js_1.ListenerType.Main);
    };
    AudioFactory.createDefaultAudioMixer = function () {
        return new AudioMixer_js_1.AudioMixer("default_mixer", "Default Mixer");
    };
    return AudioFactory;
}());
exports.AudioFactory = AudioFactory;
