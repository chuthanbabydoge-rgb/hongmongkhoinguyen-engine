"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BandwidthManager = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var BandwidthManager = /** @class */ (function () {
    function BandwidthManager() {
        this.uploadLimit = 0;
        this.downloadLimit = 0;
        this.currentUpload = 0;
        this.currentDownload = 0;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    BandwidthManager.prototype.setUploadLimit = function (limit) {
        this.uploadLimit = limit;
        this.logger.info("Upload limit set to ".concat(limit, " bytes/sec"));
    };
    BandwidthManager.prototype.setDownloadLimit = function (limit) {
        this.downloadLimit = limit;
        this.logger.info("Download limit set to ".concat(limit, " bytes/sec"));
    };
    BandwidthManager.prototype.getUploadLimit = function () {
        return this.uploadLimit;
    };
    BandwidthManager.prototype.getDownloadLimit = function () {
        return this.downloadLimit;
    };
    BandwidthManager.prototype.getCurrentUpload = function () {
        return this.currentUpload;
    };
    BandwidthManager.prototype.getCurrentDownload = function () {
        return this.currentDownload;
    };
    BandwidthManager.prototype.trackUpload = function (bytes) {
        this.currentUpload += bytes;
    };
    BandwidthManager.prototype.trackDownload = function (bytes) {
        this.currentDownload += bytes;
    };
    BandwidthManager.prototype.reset = function () {
        this.currentUpload = 0;
        this.currentDownload = 0;
    };
    BandwidthManager.prototype.tick = function (deltaTime) {
        // Decay bandwidth usage
        this.currentUpload *= 0.95;
        this.currentDownload *= 0.95;
    };
    return BandwidthManager;
}());
exports.BandwidthManager = BandwidthManager;
