"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkSettings = void 0;
var NetworkSettings = /** @class */ (function () {
    function NetworkSettings() {
        this.port = 7777;
        this.maxConnections = 100;
        this.tickRate = 30;
        this.snapshotRate = 20;
        this.enablePrediction = true;
        this.enableInterpolation = true;
        this.enableRollback = true;
        this.enableCompression = true;
        this.enableEncryption = false;
        this.timeout = 30000;
        this.heartbeatInterval = 1000;
    }
    NetworkSettings.prototype.applyConfig = function (config) {
        if (config.port !== undefined)
            this.port = config.port;
        if (config.maxConnections !== undefined)
            this.maxConnections = config.maxConnections;
        if (config.tickRate !== undefined)
            this.tickRate = config.tickRate;
        if (config.snapshotRate !== undefined)
            this.snapshotRate = config.snapshotRate;
        if (config.enablePrediction !== undefined)
            this.enablePrediction = config.enablePrediction;
        if (config.enableInterpolation !== undefined)
            this.enableInterpolation = config.enableInterpolation;
        if (config.enableRollback !== undefined)
            this.enableRollback = config.enableRollback;
        if (config.enableCompression !== undefined)
            this.enableCompression = config.enableCompression;
        if (config.enableEncryption !== undefined)
            this.enableEncryption = config.enableEncryption;
    };
    NetworkSettings.prototype.getPort = function () {
        return this.port;
    };
    NetworkSettings.prototype.setPort = function (port) {
        this.port = port;
    };
    NetworkSettings.prototype.getMaxConnections = function () {
        return this.maxConnections;
    };
    NetworkSettings.prototype.setMaxConnections = function (max) {
        this.maxConnections = max;
    };
    NetworkSettings.prototype.getTickRate = function () {
        return this.tickRate;
    };
    NetworkSettings.prototype.setTickRate = function (rate) {
        this.tickRate = rate;
    };
    NetworkSettings.prototype.getSnapshotRate = function () {
        return this.snapshotRate;
    };
    NetworkSettings.prototype.setSnapshotRate = function (rate) {
        this.snapshotRate = rate;
    };
    NetworkSettings.prototype.isPredictionEnabled = function () {
        return this.enablePrediction;
    };
    NetworkSettings.prototype.isInterpolationEnabled = function () {
        return this.enableInterpolation;
    };
    NetworkSettings.prototype.isRollbackEnabled = function () {
        return this.enableRollback;
    };
    NetworkSettings.prototype.isCompressionEnabled = function () {
        return this.enableCompression;
    };
    NetworkSettings.prototype.isEncryptionEnabled = function () {
        return this.enableEncryption;
    };
    NetworkSettings.prototype.setPredictionEnabled = function (enabled) {
        this.enablePrediction = enabled;
    };
    NetworkSettings.prototype.setInterpolationEnabled = function (enabled) {
        this.enableInterpolation = enabled;
    };
    NetworkSettings.prototype.setRollbackEnabled = function (enabled) {
        this.enableRollback = enabled;
    };
    NetworkSettings.prototype.setCompressionEnabled = function (enabled) {
        this.enableCompression = enabled;
    };
    NetworkSettings.prototype.setEncryptionEnabled = function (enabled) {
        this.enableEncryption = enabled;
    };
    NetworkSettings.prototype.getTimeout = function () {
        return this.timeout;
    };
    NetworkSettings.prototype.setTimeout = function (timeout) {
        this.timeout = timeout;
    };
    NetworkSettings.prototype.getHeartbeatInterval = function () {
        return this.heartbeatInterval;
    };
    NetworkSettings.prototype.setHeartbeatInterval = function (interval) {
        this.heartbeatInterval = interval;
    };
    NetworkSettings.prototype.reset = function () {
        this.port = 7777;
        this.maxConnections = 100;
        this.tickRate = 30;
        this.snapshotRate = 20;
        this.enablePrediction = true;
        this.enableInterpolation = true;
        this.enableRollback = true;
        this.enableCompression = true;
        this.enableEncryption = false;
        this.timeout = 30000;
        this.heartbeatInterval = 1000;
    };
    return NetworkSettings;
}());
exports.NetworkSettings = NetworkSettings;
