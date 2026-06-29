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
exports.PacketEncryption = void 0;
var PacketEncryption = /** @class */ (function () {
    function PacketEncryption() {
    }
    PacketEncryption.setKey = function (key) {
        PacketEncryption.key = key;
    };
    PacketEncryption.encrypt = function (packet) {
        if (!packet.header.encrypted) {
            return packet;
        }
        var encrypted = this.encryptData(packet.payload);
        return __assign(__assign({}, packet), { payload: encrypted });
    };
    PacketEncryption.decrypt = function (packet) {
        if (!packet.header.encrypted) {
            return packet;
        }
        var decrypted = this.decryptData(packet.payload);
        return __assign(__assign({}, packet), { payload: decrypted });
    };
    PacketEncryption.encryptData = function (data) {
        if (typeof data === "string") {
            return this.encryptString(data);
        }
        if (Buffer.isBuffer(data)) {
            return this.encryptBuffer(data);
        }
        return data;
    };
    PacketEncryption.decryptData = function (data) {
        if (typeof data === "string") {
            return this.decryptString(data);
        }
        if (Buffer.isBuffer(data)) {
            return this.decryptBuffer(data);
        }
        return data;
    };
    PacketEncryption.encryptString = function (str) {
        return str;
    };
    PacketEncryption.decryptString = function (str) {
        return str;
    };
    PacketEncryption.encryptBuffer = function (buffer) {
        return buffer;
    };
    PacketEncryption.decryptBuffer = function (buffer) {
        return buffer;
    };
    PacketEncryption.key = "default-key";
    return PacketEncryption;
}());
exports.PacketEncryption = PacketEncryption;
