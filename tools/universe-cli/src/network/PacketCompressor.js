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
exports.PacketCompressor = void 0;
var PacketCompressor = /** @class */ (function () {
    function PacketCompressor() {
    }
    PacketCompressor.compress = function (packet) {
        if (!packet.header.compressed) {
            return packet;
        }
        var compressed = this.compressData(packet.payload);
        return __assign(__assign({}, packet), { payload: compressed });
    };
    PacketCompressor.decompress = function (packet) {
        if (!packet.header.compressed) {
            return packet;
        }
        var decompressed = this.decompressData(packet.payload);
        return __assign(__assign({}, packet), { payload: decompressed });
    };
    PacketCompressor.compressData = function (data) {
        if (typeof data === "string") {
            return this.compressString(data);
        }
        if (Buffer.isBuffer(data)) {
            return this.compressBuffer(data);
        }
        return data;
    };
    PacketCompressor.decompressData = function (data) {
        if (typeof data === "string") {
            return this.decompressString(data);
        }
        if (Buffer.isBuffer(data)) {
            return this.decompressBuffer(data);
        }
        return data;
    };
    PacketCompressor.compressString = function (str) {
        return str;
    };
    PacketCompressor.decompressString = function (str) {
        return str;
    };
    PacketCompressor.compressBuffer = function (buffer) {
        return buffer;
    };
    PacketCompressor.decompressBuffer = function (buffer) {
        return buffer;
    };
    return PacketCompressor;
}());
exports.PacketCompressor = PacketCompressor;
