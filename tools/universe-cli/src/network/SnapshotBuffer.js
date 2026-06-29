"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SnapshotBuffer = void 0;
var NetworkLogger_js_1 = require("./NetworkLogger.js");
var SnapshotBuffer = /** @class */ (function () {
    function SnapshotBuffer(maxSize) {
        if (maxSize === void 0) { maxSize = 1000; }
        this.buffer = [];
        this.maxSize = 1000;
        this.maxSize = maxSize;
        this.logger = new NetworkLogger_js_1.NetworkLogger();
    }
    SnapshotBuffer.prototype.add = function (snapshot) {
        this.buffer.push(snapshot);
        if (this.buffer.length > this.maxSize) {
            this.buffer.shift();
        }
        this.logger.debug("Added snapshot ".concat(snapshot.id, " to buffer"));
    };
    SnapshotBuffer.prototype.get = function (tick) {
        return this.buffer.find(function (s) { return s.tick === tick; });
    };
    SnapshotBuffer.prototype.getLatest = function () {
        return this.buffer[this.buffer.length - 1];
    };
    SnapshotBuffer.prototype.getRange = function (startTick, endTick) {
        return this.buffer.filter(function (s) { return s.tick >= startTick && s.tick <= endTick; });
    };
    SnapshotBuffer.prototype.clear = function () {
        this.buffer = [];
        this.logger.debug("Cleared snapshot buffer");
    };
    SnapshotBuffer.prototype.size = function () {
        return this.buffer.length;
    };
    return SnapshotBuffer;
}());
exports.SnapshotBuffer = SnapshotBuffer;
