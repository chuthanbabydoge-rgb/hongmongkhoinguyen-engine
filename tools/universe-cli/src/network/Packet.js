"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PacketBuilder = exports.PacketType = void 0;
var PacketType;
(function (PacketType) {
    PacketType["Connection"] = "connection";
    PacketType["Disconnection"] = "disconnection";
    PacketType["Heartbeat"] = "heartbeat";
    PacketType["Ack"] = "ack";
    PacketType["Nak"] = "nak";
    PacketType["Data"] = "data";
    PacketType["RPC"] = "rpc";
    PacketType["Snapshot"] = "snapshot";
    PacketType["Delta"] = "delta";
    PacketType["Replication"] = "replication";
    PacketType["Input"] = "input";
    PacketType["State"] = "state";
    PacketType["Custom"] = "custom";
})(PacketType || (exports.PacketType = PacketType = {}));
var PacketBuilder = /** @class */ (function () {
    function PacketBuilder() {
        this.header = {};
        this.payload = null;
    }
    PacketBuilder.prototype.setType = function (type) {
        this.header.type = type;
        return this;
    };
    PacketBuilder.prototype.setSequence = function (sequence) {
        this.header.sequence = sequence;
        return this;
    };
    PacketBuilder.prototype.setTimestamp = function (timestamp) {
        this.header.timestamp = timestamp;
        return this;
    };
    PacketBuilder.prototype.setChannel = function (channel) {
        this.header.channel = channel;
        return this;
    };
    PacketBuilder.prototype.setPriority = function (priority) {
        this.header.priority = priority;
        return this;
    };
    PacketBuilder.prototype.setCompressed = function (compressed) {
        this.header.compressed = compressed;
        return this;
    };
    PacketBuilder.prototype.setEncrypted = function (encrypted) {
        this.header.encrypted = encrypted;
        return this;
    };
    PacketBuilder.prototype.setPayload = function (payload) {
        this.payload = payload;
        return this;
    };
    PacketBuilder.prototype.build = function () {
        return {
            header: {
                sequence: this.header.sequence || 0,
                timestamp: this.header.timestamp || Date.now(),
                type: this.header.type || PacketType.Data,
                channel: this.header.channel || 0,
                priority: this.header.priority || 0,
                compressed: this.header.compressed || false,
                encrypted: this.header.encrypted || false,
                checksum: this.header.checksum
            },
            payload: this.payload
        };
    };
    return PacketBuilder;
}());
exports.PacketBuilder = PacketBuilder;
