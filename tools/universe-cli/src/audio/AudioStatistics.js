"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioStatistics = void 0;
var AudioStatistics = /** @class */ (function () {
    function AudioStatistics() {
        this.sourceCount = 0;
        this.listenerCount = 0;
        this.playCount = 0;
        this.pauseCount = 0;
        this.stopCount = 0;
        this.totalPlayTime = 0;
        this.peakSourceCount = 0;
        this.currentMemoryUsage = 0;
        this.peakMemoryUsage = 0;
    }
    AudioStatistics.prototype.incrementSourceCount = function () {
        this.sourceCount++;
        if (this.sourceCount > this.peakSourceCount) {
            this.peakSourceCount = this.sourceCount;
        }
    };
    AudioStatistics.prototype.decrementSourceCount = function () {
        this.sourceCount = Math.max(0, this.sourceCount - 1);
    };
    AudioStatistics.prototype.incrementListenerCount = function () {
        this.listenerCount++;
    };
    AudioStatistics.prototype.decrementListenerCount = function () {
        this.listenerCount = Math.max(0, this.listenerCount - 1);
    };
    AudioStatistics.prototype.incrementPlayCount = function () {
        this.playCount++;
    };
    AudioStatistics.prototype.incrementPauseCount = function () {
        this.pauseCount++;
    };
    AudioStatistics.prototype.incrementStopCount = function () {
        this.stopCount++;
    };
    AudioStatistics.prototype.addPlayTime = function (time) {
        this.totalPlayTime += time;
    };
    AudioStatistics.prototype.setMemoryUsage = function (bytes) {
        this.currentMemoryUsage = bytes;
        if (bytes > this.peakMemoryUsage) {
            this.peakMemoryUsage = bytes;
        }
    };
    AudioStatistics.prototype.update = function (deltaTime) {
        // Update statistics over time
    };
    AudioStatistics.prototype.getSourceCount = function () {
        return this.sourceCount;
    };
    AudioStatistics.prototype.getListenerCount = function () {
        return this.listenerCount;
    };
    AudioStatistics.prototype.getPlayCount = function () {
        return this.playCount;
    };
    AudioStatistics.prototype.getPauseCount = function () {
        return this.pauseCount;
    };
    AudioStatistics.prototype.getStopCount = function () {
        return this.stopCount;
    };
    AudioStatistics.prototype.getTotalPlayTime = function () {
        return this.totalPlayTime;
    };
    AudioStatistics.prototype.getPeakSourceCount = function () {
        return this.peakSourceCount;
    };
    AudioStatistics.prototype.getCurrentMemoryUsage = function () {
        return this.currentMemoryUsage;
    };
    AudioStatistics.prototype.getPeakMemoryUsage = function () {
        return this.peakMemoryUsage;
    };
    AudioStatistics.prototype.reset = function () {
        this.sourceCount = 0;
        this.listenerCount = 0;
        this.playCount = 0;
        this.pauseCount = 0;
        this.stopCount = 0;
        this.totalPlayTime = 0;
        this.peakSourceCount = 0;
        this.currentMemoryUsage = 0;
        this.peakMemoryUsage = 0;
    };
    AudioStatistics.prototype.clone = function () {
        var clone = new AudioStatistics();
        clone.sourceCount = this.sourceCount;
        clone.listenerCount = this.listenerCount;
        clone.playCount = this.playCount;
        clone.pauseCount = this.pauseCount;
        clone.stopCount = this.stopCount;
        clone.totalPlayTime = this.totalPlayTime;
        clone.peakSourceCount = this.peakSourceCount;
        clone.currentMemoryUsage = this.currentMemoryUsage;
        clone.peakMemoryUsage = this.peakMemoryUsage;
        return clone;
    };
    return AudioStatistics;
}());
exports.AudioStatistics = AudioStatistics;
