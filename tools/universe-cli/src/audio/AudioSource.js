"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioSource = void 0;
var Audio_js_1 = require("./Audio.js");
var AudioSource = /** @class */ (function () {
    function AudioSource(id) {
        this.id = id;
        this.clip = null;
        this.state = Audio_js_1.AudioState.Stopped;
        this.volume = 1.0;
        this.pitch = 1.0;
        this.loop = false;
        this.priority = 0;
        this.mute = false;
        this.spatialBlend = 0.0;
        this.minDistance = 1.0;
        this.maxDistance = 100.0;
        this.position = { x: 0, y: 0, z: 0 };
        this.velocity = { x: 0, y: 0, z: 0 };
        this.dopplerLevel = 1.0;
        this.coneInnerAngle = 360.0;
        this.coneOuterAngle = 360.0;
        this.coneOuterGain = 0.0;
    }
    AudioSource.prototype.setClip = function (clip) {
        this.clip = clip;
    };
    AudioSource.prototype.getClip = function () {
        return this.clip;
    };
    AudioSource.prototype.play = function () {
        if (this.clip) {
            this.state = Audio_js_1.AudioState.Playing;
        }
    };
    AudioSource.prototype.pause = function () {
        this.state = Audio_js_1.AudioState.Paused;
    };
    AudioSource.prototype.resume = function () {
        if (this.state === Audio_js_1.AudioState.Paused) {
            this.state = Audio_js_1.AudioState.Playing;
        }
    };
    AudioSource.prototype.stop = function () {
        this.state = Audio_js_1.AudioState.Stopped;
    };
    AudioSource.prototype.seek = function (time) {
        // Seek implementation
    };
    AudioSource.prototype.setVolume = function (volume) {
        this.volume = Math.max(0, Math.min(1, volume));
    };
    AudioSource.prototype.getVolume = function () {
        return this.mute ? 0 : this.volume;
    };
    AudioSource.prototype.setPitch = function (pitch) {
        this.pitch = Math.max(0.1, Math.min(2, pitch));
    };
    AudioSource.prototype.getPitch = function () {
        return this.pitch;
    };
    AudioSource.prototype.setLoop = function (loop) {
        this.loop = loop;
    };
    AudioSource.prototype.isLooping = function () {
        return this.loop;
    };
    AudioSource.prototype.setPriority = function (priority) {
        this.priority = priority;
    };
    AudioSource.prototype.getPriority = function () {
        return this.priority;
    };
    AudioSource.prototype.setMute = function (mute) {
        this.mute = mute;
    };
    AudioSource.prototype.isMuted = function () {
        return this.mute;
    };
    AudioSource.prototype.setSpatialBlend = function (blend) {
        this.spatialBlend = Math.max(0, Math.min(1, blend));
    };
    AudioSource.prototype.getSpatialBlend = function () {
        return this.spatialBlend;
    };
    AudioSource.prototype.setMinDistance = function (distance) {
        this.minDistance = Math.max(0, distance);
    };
    AudioSource.prototype.setMaxDistance = function (distance) {
        this.maxDistance = Math.max(this.minDistance, distance);
    };
    AudioSource.prototype.setPosition = function (x, y, z) {
        this.position = { x: x, y: y, z: z };
    };
    AudioSource.prototype.getPosition = function () {
        return __assign({}, this.position);
    };
    AudioSource.prototype.setVelocity = function (x, y, z) {
        this.velocity = { x: x, y: y, z: z };
    };
    AudioSource.prototype.setDopplerLevel = function (level) {
        this.dopplerLevel = Math.max(0, level);
    };
    AudioSource.prototype.setConeAngles = function (inner, outer, outerGain) {
        this.coneInnerAngle = inner;
        this.coneOuterAngle = outer;
        this.coneOuterGain = outerGain;
    };
    AudioSource.prototype.isPlaying = function () {
        return this.state === Audio_js_1.AudioState.Playing;
    };
    AudioSource.prototype.isPaused = function () {
        return this.state === Audio_js_1.AudioState.Paused;
    };
    AudioSource.prototype.isStopped = function () {
        return this.state === Audio_js_1.AudioState.Stopped;
    };
    AudioSource.prototype.clone = function () {
        var clone = new AudioSource(this.id);
        clone.clip = this.clip;
        clone.volume = this.volume;
        clone.pitch = this.pitch;
        clone.loop = this.loop;
        clone.priority = this.priority;
        clone.mute = this.mute;
        clone.spatialBlend = this.spatialBlend;
        clone.minDistance = this.minDistance;
        clone.maxDistance = this.maxDistance;
        clone.position = __assign({}, this.position);
        clone.velocity = __assign({}, this.velocity);
        clone.dopplerLevel = this.dopplerLevel;
        clone.coneInnerAngle = this.coneInnerAngle;
        clone.coneOuterAngle = this.coneOuterAngle;
        clone.coneOuterGain = this.coneOuterGain;
        return clone;
    };
    return AudioSource;
}());
exports.AudioSource = AudioSource;
