"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationPlayer = void 0;
var events_1 = require("events");
var AnimationMixer_js_1 = require("./AnimationMixer.js");
var AnimationPose_js_1 = require("./AnimationPose.js");
var AnimationPlayer = /** @class */ (function (_super) {
    __extends(AnimationPlayer, _super);
    function AnimationPlayer() {
        var _this = _super.call(this) || this;
        _this.clip = null;
        _this.isPlaying = false;
        _this.isPaused = false;
        _this.time = 0;
        _this.playbackSpeed = 1.0;
        _this.loop = true;
        _this.currentPose = null;
        _this.mixer = new AnimationMixer_js_1.AnimationMixer();
        return _this;
    }
    AnimationPlayer.prototype.setClip = function (clip) {
        this.clip = clip;
        this.mixer.setCurrentClip(clip);
        this.time = 0;
        this.currentPose = new AnimationPose_js_1.AnimationPose();
    };
    AnimationPlayer.prototype.getClip = function () {
        return this.clip;
    };
    AnimationPlayer.prototype.play = function () {
        if (!this.clip) {
            return;
        }
        this.isPlaying = true;
        this.isPaused = false;
        this.emit("play");
    };
    AnimationPlayer.prototype.pause = function () {
        this.isPaused = true;
        this.emit("pause");
    };
    AnimationPlayer.prototype.resume = function () {
        this.isPaused = false;
        this.emit("resume");
    };
    AnimationPlayer.prototype.stop = function () {
        this.isPlaying = false;
        this.isPaused = false;
        this.time = 0;
        this.mixer.reset();
        this.emit("stop");
    };
    AnimationPlayer.prototype.crossFade = function (clip, duration) {
        this.mixer.crossFade(clip, duration);
        this.emit("crossFade", { clip: clip, duration: duration });
    };
    AnimationPlayer.prototype.blend = function (clip1, clip2, weight) {
        var pose = this.mixer.blend(clip1, clip2, weight);
        if (pose) {
            this.currentPose = pose;
        }
    };
    AnimationPlayer.prototype.setPlaybackSpeed = function (speed) {
        this.playbackSpeed = Math.max(0, speed);
    };
    AnimationPlayer.prototype.getPlaybackSpeed = function () {
        return this.playbackSpeed;
    };
    AnimationPlayer.prototype.setLoop = function (loop) {
        this.loop = loop;
    };
    AnimationPlayer.prototype.shouldLoop = function () {
        return this.loop;
    };
    AnimationPlayer.prototype.setTime = function (time) {
        this.time = Math.max(0, time);
    };
    AnimationPlayer.prototype.getTime = function () {
        return this.time;
    };
    AnimationPlayer.prototype.getNormalizedTime = function () {
        if (!this.clip) {
            return 0;
        }
        return this.clip.duration > 0 ? this.time / this.clip.duration : 0;
    };
    AnimationPlayer.prototype.getCurrentPose = function () {
        return this.currentPose;
    };
    AnimationPlayer.prototype.isPlayingAnimation = function () {
        return this.isPlaying && !this.isPaused;
    };
    AnimationPlayer.prototype.isPausedAnimation = function () {
        return this.isPaused;
    };
    AnimationPlayer.prototype.update = function (deltaTime) {
        if (!this.isPlaying || this.isPaused || !this.clip) {
            return;
        }
        this.time += deltaTime * this.playbackSpeed;
        if (this.time >= this.clip.duration) {
            if (this.loop) {
                this.time = this.time % this.clip.duration;
            }
            else {
                this.time = this.clip.duration;
                this.isPlaying = false;
                this.emit("complete");
            }
        }
        this.currentPose = this.mixer.update(deltaTime);
        if (!this.currentPose) {
            this.currentPose = new AnimationPose_js_1.AnimationPose();
        }
        this.emit("update", { time: this.time, pose: this.currentPose });
    };
    AnimationPlayer.prototype.setBlendMode = function (mode) {
        this.mixer.setBlendMode(mode);
    };
    AnimationPlayer.prototype.getBlendMode = function () {
        return this.mixer.getBlendMode();
    };
    AnimationPlayer.prototype.isBlending = function () {
        return this.mixer.isBlending();
    };
    AnimationPlayer.prototype.getBlendProgress = function () {
        return this.mixer.getBlendProgress();
    };
    AnimationPlayer.prototype.clone = function () {
        var clone = new AnimationPlayer();
        clone.clip = this.clip ? this.clip.clone() : null;
        clone.mixer = this.mixer.clone();
        clone.isPlaying = this.isPlaying;
        clone.isPaused = this.isPaused;
        clone.time = this.time;
        clone.playbackSpeed = this.playbackSpeed;
        clone.loop = this.loop;
        clone.currentPose = this.currentPose ? this.currentPose.clone() : null;
        return clone;
    };
    return AnimationPlayer;
}(events_1.EventEmitter));
exports.AnimationPlayer = AnimationPlayer;
