"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioContext = void 0;
var AudioContext = /** @class */ (function () {
    function AudioContext() {
        this.activeClip = null;
        this.activeSource = null;
        this.activeListener = null;
        this.mixer = null;
        this.time = 0;
        this.deltaTime = 0;
    }
    AudioContext.prototype.setActiveClip = function (clip) {
        this.activeClip = clip;
    };
    AudioContext.prototype.getActiveClip = function () {
        return this.activeClip;
    };
    AudioContext.prototype.setActiveSource = function (source) {
        this.activeSource = source;
    };
    AudioContext.prototype.getActiveSource = function () {
        return this.activeSource;
    };
    AudioContext.prototype.setActiveListener = function (listener) {
        this.activeListener = listener;
    };
    AudioContext.prototype.getActiveListener = function () {
        return this.activeListener;
    };
    AudioContext.prototype.setMixer = function (mixer) {
        this.mixer = mixer;
    };
    AudioContext.prototype.getMixer = function () {
        return this.mixer;
    };
    AudioContext.prototype.setTime = function (time) {
        this.time = time;
    };
    AudioContext.prototype.getTime = function () {
        return this.time;
    };
    AudioContext.prototype.setDeltaTime = function (deltaTime) {
        this.deltaTime = deltaTime;
    };
    AudioContext.prototype.getDeltaTime = function () {
        return this.deltaTime;
    };
    AudioContext.prototype.update = function (deltaTime) {
        this.deltaTime = deltaTime;
        this.time += deltaTime;
    };
    AudioContext.prototype.reset = function () {
        this.activeClip = null;
        this.activeSource = null;
        this.activeListener = null;
        this.mixer = null;
        this.time = 0;
        this.deltaTime = 0;
    };
    AudioContext.prototype.validate = function () {
        return this.activeSource !== null || this.activeClip !== null;
    };
    AudioContext.prototype.clone = function () {
        var clone = new AudioContext();
        clone.activeClip = this.activeClip;
        clone.activeSource = this.activeSource;
        clone.activeListener = this.activeListener;
        clone.mixer = this.mixer;
        clone.time = this.time;
        clone.deltaTime = this.deltaTime;
        return clone;
    };
    return AudioContext;
}());
exports.AudioContext = AudioContext;
