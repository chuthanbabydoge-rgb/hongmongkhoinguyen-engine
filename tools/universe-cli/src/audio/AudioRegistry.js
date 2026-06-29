"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioRegistry = void 0;
var AudioRegistry = /** @class */ (function () {
    function AudioRegistry() {
        this.clips = new Map();
        this.sources = new Map();
        this.listeners = new Map();
        this.mixers = new Map();
    }
    AudioRegistry.getInstance = function () {
        if (!AudioRegistry.instance) {
            AudioRegistry.instance = new AudioRegistry();
        }
        return AudioRegistry.instance;
    };
    AudioRegistry.prototype.registerClip = function (clip) {
        this.clips.set(clip.id, clip);
    };
    AudioRegistry.prototype.unregisterClip = function (id) {
        this.clips.delete(id);
    };
    AudioRegistry.prototype.getClip = function (id) {
        return this.clips.get(id);
    };
    AudioRegistry.prototype.getClipByName = function (name) {
        return Array.from(this.clips.values()).find(function (clip) { return clip.name === name; });
    };
    AudioRegistry.prototype.getAllClips = function () {
        return Array.from(this.clips.values());
    };
    AudioRegistry.prototype.getClipsByType = function (type) {
        return Array.from(this.clips.values()).filter(function (clip) { return clip.type === type; });
    };
    AudioRegistry.prototype.registerSource = function (source) {
        this.sources.set(source.id, source);
    };
    AudioRegistry.prototype.unregisterSource = function (id) {
        this.sources.delete(id);
    };
    AudioRegistry.prototype.getSource = function (id) {
        return this.sources.get(id);
    };
    AudioRegistry.prototype.getAllSources = function () {
        return Array.from(this.sources.values());
    };
    AudioRegistry.prototype.registerListener = function (listener) {
        this.listeners.set(listener.id, listener);
    };
    AudioRegistry.prototype.unregisterListener = function (id) {
        this.listeners.delete(id);
    };
    AudioRegistry.prototype.getListener = function (id) {
        return this.listeners.get(id);
    };
    AudioRegistry.prototype.getAllListeners = function () {
        return Array.from(this.listeners.values());
    };
    AudioRegistry.prototype.registerMixer = function (mixer) {
        this.mixers.set(mixer.id, mixer);
    };
    AudioRegistry.prototype.unregisterMixer = function (id) {
        this.mixers.delete(id);
    };
    AudioRegistry.prototype.getMixer = function (id) {
        return this.mixers.get(id);
    };
    AudioRegistry.prototype.getAllMixers = function () {
        return Array.from(this.mixers.values());
    };
    AudioRegistry.prototype.clear = function () {
        this.clips.clear();
        this.sources.clear();
        this.listeners.clear();
        this.mixers.clear();
    };
    AudioRegistry.prototype.getStatistics = function () {
        return {
            clipCount: this.clips.size,
            sourceCount: this.sources.size,
            listenerCount: this.listeners.size,
            mixerCount: this.mixers.size
        };
    };
    return AudioRegistry;
}());
exports.AudioRegistry = AudioRegistry;
