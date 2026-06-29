"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PacketSerializer = void 0;
var PacketSerializer = /** @class */ (function () {
    function PacketSerializer() {
    }
    PacketSerializer.serialize = function (packet) {
        var headerBuffer = this.serializeHeader(packet.header);
        var payloadBuffer = this.serializePayload(packet.payload);
        var totalLength = 4 + headerBuffer.length + payloadBuffer.length;
        var buffer = Buffer.alloc(totalLength);
        buffer.writeUInt32LE(headerBuffer.length, 0);
        headerBuffer.copy(buffer, 4);
        payloadBuffer.copy(buffer, 4 + headerBuffer.length);
        return buffer;
    };
    PacketSerializer.deserialize = function (buffer) {
        var headerLength = buffer.readUInt32LE(0);
        var headerBuffer = buffer.slice(4, 4 + headerLength);
        var payloadBuffer = buffer.slice(4 + headerLength);
        var header = this.deserializeHeader(headerBuffer);
        var payload = this.deserializePayload(payloadBuffer);
        return { header: header, payload: payload };
    };
    PacketSerializer.serializeHeader = function (header) {
        var buffer = Buffer.alloc(32);
        buffer.writeUInt32LE(header.sequence, 0);
        buffer.writeDoubleLE(header.timestamp, 4);
        buffer.writeUInt8(this.packetTypeToByte(header.type), 12);
        buffer.writeUInt8(header.channel, 13);
        buffer.writeUInt8(header.priority, 14);
        buffer.writeUInt8(header.compressed ? 1 : 0, 15);
        buffer.writeUInt8(header.encrypted ? 1 : 0, 16);
        if (header.checksum !== undefined) {
            buffer.writeUInt32LE(header.checksum, 20);
        }
        return buffer;
    };
    PacketSerializer.deserializeHeader = function (buffer) {
        return {
            sequence: buffer.readUInt32LE(0),
            timestamp: buffer.readDoubleLE(4),
            type: this.byteToPacketType(buffer.readUInt8(12)),
            channel: buffer.readUInt8(13),
            priority: buffer.readUInt8(14),
            compressed: buffer.readUInt8(15) === 1,
            encrypted: buffer.readUInt8(16) === 1,
            checksum: buffer.readUInt32LE(20)
        };
    };
    PacketSerializer.serializePayload = function (payload) {
        if (payload === null || payload === undefined) {
            return Buffer.alloc(0);
        }
        if (typeof payload === "string") {
            return Buffer.from(payload, "utf-8");
        }
        if (Buffer.isBuffer(payload)) {
            return payload;
        }
        return Buffer.from(JSON.stringify(payload), "utf-8");
    };
    PacketSerializer.deserializePayload = function (buffer) {
        if (buffer.length === 0) {
            return null;
        }
        try {
            return JSON.parse(buffer.toString("utf-8"));
        }
        catch (_a) {
            return buffer;
        }
    };
    PacketSerializer.packetTypeToByte = function (type) {
        var types = ["connection", "disconnection", "heartbeat", "ack", "nak", "data", "rpc", "snapshot", "delta", "replication", "input", "state", "custom"];
        return types.indexOf(type) || 0;
    };
    PacketSerializer.byteToPacketType = function (byte) {
        var types = ["connection", "disconnection", "heartbeat", "ack", "nak", "data", "rpc", "snapshot", "delta", "replication", "input", "state", "custom"];
        return (types[byte] || "data");
    };
    return PacketSerializer;
}());
exports.PacketSerializer = PacketSerializer;
