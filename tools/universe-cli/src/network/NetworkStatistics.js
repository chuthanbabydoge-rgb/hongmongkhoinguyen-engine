"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NetworkStatistics = void 0;
var NetworkStatistics = /** @class */ (function () {
    function NetworkStatistics() {
        this.packetsSent = 0;
        this.packetsReceived = 0;
        this.bytesSent = 0;
        this.bytesReceived = 0;
        this.rtt = 0;
        this.jitter = 0;
        this.packetLoss = 0;
        this.bandwidthUpload = 0;
        this.bandwidthDownload = 0;
        this.replicationCount = 0;
        this.snapshotSize = 0;
    }
    NetworkStatistics.prototype.trackSent = function (data) {
        this.packetsSent++;
        this.bytesSent += this.calculateSize(data);
    };
    NetworkStatistics.prototype.trackReceived = function (data) {
        this.packetsReceived++;
        this.bytesReceived += this.calculateSize(data);
    };
    NetworkStatistics.prototype.trackBroadcast = function (data) {
        this.packetsSent++;
        this.bytesSent += this.calculateSize(data);
    };
    NetworkStatistics.prototype.trackReplication = function () {
        this.replicationCount++;
    };
    NetworkStatistics.prototype.trackSnapshot = function (size) {
        this.snapshotSize = size;
    };
    NetworkStatistics.prototype.updateRTT = function (rtt) {
        this.rtt = rtt;
    };
    NetworkStatistics.prototype.updateJitter = function (jitter) {
        this.jitter = jitter;
    };
    NetworkStatistics.prototype.updatePacketLoss = function (loss) {
        this.packetLoss = loss;
    };
    NetworkStatistics.prototype.updateBandwidth = function (upload, download) {
        this.bandwidthUpload = upload;
        this.bandwidthDownload = download;
    };
    NetworkStatistics.prototype.getPacketsSent = function () {
        return this.packetsSent;
    };
    NetworkStatistics.prototype.getPacketsReceived = function () {
        return this.packetsReceived;
    };
    NetworkStatistics.prototype.getBytesSent = function () {
        return this.bytesSent;
    };
    NetworkStatistics.prototype.getBytesReceived = function () {
        return this.bytesReceived;
    };
    NetworkStatistics.prototype.getRTT = function () {
        return this.rtt;
    };
    NetworkStatistics.prototype.getJitter = function () {
        return this.jitter;
    };
    NetworkStatistics.prototype.getPacketLoss = function () {
        return this.packetLoss;
    };
    NetworkStatistics.prototype.getBandwidthUpload = function () {
        return this.bandwidthUpload;
    };
    NetworkStatistics.prototype.getBandwidthDownload = function () {
        return this.bandwidthDownload;
    };
    NetworkStatistics.prototype.getReplicationCount = function () {
        return this.replicationCount;
    };
    NetworkStatistics.prototype.getSnapshotSize = function () {
        return this.snapshotSize;
    };
    NetworkStatistics.prototype.reset = function () {
        this.packetsSent = 0;
        this.packetsReceived = 0;
        this.bytesSent = 0;
        this.bytesReceived = 0;
        this.replicationCount = 0;
        this.snapshotSize = 0;
    };
    NetworkStatistics.prototype.calculateSize = function (data) {
        if (typeof data === "string") {
            return data.length;
        }
        if (Buffer.isBuffer(data)) {
            return data.length;
        }
        if (typeof data === "object") {
            return JSON.stringify(data).length;
        }
        return 0;
    };
    return NetworkStatistics;
}());
exports.NetworkStatistics = NetworkStatistics;
