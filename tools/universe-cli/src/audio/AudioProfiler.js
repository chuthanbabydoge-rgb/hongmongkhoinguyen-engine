"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioProfiler = void 0;
var AudioProfiler = /** @class */ (function () {
    function AudioProfiler() {
        this.enabled = true;
        this.frameTime = 0;
        this.peakFrameTime = 0;
        this.totalFrames = 0;
        this.totalTime = 0;
    }
    AudioProfiler.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AudioProfiler.prototype.isEnabled = function () {
        return this.enabled;
    };
    AudioProfiler.prototype.startFrame = function () {
        if (!this.enabled) {
            return;
        }
        this.frameTime = performance.now();
    };
    AudioProfiler.prototype.endFrame = function () {
        if (!this.enabled) {
            return;
        }
        var elapsed = performance.now() - this.frameTime;
        this.totalFrames++;
        this.totalTime += elapsed;
        if (elapsed > this.peakFrameTime) {
            this.peakFrameTime = elapsed;
        }
    };
    AudioProfiler.prototype.getAverageFrameTime = function () {
        if (this.totalFrames === 0) {
            return 0;
        }
        return this.totalTime / this.totalFrames;
    };
    AudioProfiler.prototype.getPeakFrameTime = function () {
        return this.peakFrameTime;
    };
    AudioProfiler.prototype.getTotalFrames = function () {
        return this.totalFrames;
    };
    AudioProfiler.prototype.getTotalTime = function () {
        return this.totalTime;
    };
    AudioProfiler.prototype.getFPS = function () {
        var avgTime = this.getAverageFrameTime();
        if (avgTime === 0) {
            return 0;
        }
        return 1000 / avgTime;
    };
    AudioProfiler.prototype.reset = function () {
        this.frameTime = 0;
        this.peakFrameTime = 0;
        this.totalFrames = 0;
        this.totalTime = 0;
    };
    AudioProfiler.prototype.clone = function () {
        var clone = new AudioProfiler();
        clone.enabled = this.enabled;
        return clone;
    };
    return AudioProfiler;
}());
exports.AudioProfiler = AudioProfiler;
