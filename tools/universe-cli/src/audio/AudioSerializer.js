"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioSerializer = exports.SerializationFormat = void 0;
var AudioClip_js_1 = require("./AudioClip.js");
var SerializationFormat;
(function (SerializationFormat) {
    SerializationFormat["JSON"] = "json";
    SerializationFormat["Binary"] = "binary";
    SerializationFormat["XML"] = "xml";
})(SerializationFormat || (exports.SerializationFormat = SerializationFormat = {}));
var AudioSerializer = /** @class */ (function () {
    function AudioSerializer(format) {
        if (format === void 0) { format = SerializationFormat.JSON; }
        this.format = format;
    }
    AudioSerializer.prototype.setFormat = function (format) {
        this.format = format;
    };
    AudioSerializer.prototype.getFormat = function () {
        return this.format;
    };
    AudioSerializer.prototype.serialize = function (clip) {
        switch (this.format) {
            case SerializationFormat.JSON:
                return this.serializeJSON(clip);
            case SerializationFormat.Binary:
                return this.serializeBinary(clip);
            case SerializationFormat.XML:
                return this.serializeXML(clip);
            default:
                return this.serializeJSON(clip);
        }
    };
    AudioSerializer.prototype.deserialize = function (data) {
        if (typeof data === "string") {
            if (this.format === SerializationFormat.JSON) {
                return this.deserializeJSON(data);
            }
            else if (this.format === SerializationFormat.XML) {
                return this.deserializeXML(data);
            }
        }
        else {
            return this.deserializeBinary(data);
        }
        throw new Error("Unsupported format");
    };
    AudioSerializer.prototype.serializeJSON = function (clip) {
        var obj = {
            id: clip.id,
            name: clip.name,
            type: clip.type,
            format: clip.format,
            duration: clip.duration,
            sampleRate: clip.sampleRate,
            channels: clip.channels,
            bitrate: clip.bitrate,
            streaming: clip.streaming,
            compressed: clip.compressed,
            loaded: clip.loaded
        };
        return JSON.stringify(obj);
    };
    AudioSerializer.prototype.deserializeJSON = function (data) {
        var obj = JSON.parse(data);
        var clip = new AudioClip_js_1.AudioClip(obj.id, obj.name, obj.type, obj.format, obj.duration, obj.sampleRate, obj.channels);
        clip.bitrate = obj.bitrate;
        clip.streaming = obj.streaming;
        clip.compressed = obj.compressed;
        return clip;
    };
    AudioSerializer.prototype.serializeBinary = function (clip) {
        // Binary serialization implementation
        return new ArrayBuffer(0);
    };
    AudioSerializer.prototype.deserializeBinary = function (data) {
        // Binary deserialization implementation
        return new AudioClip_js_1.AudioClip("temp", "temp", "sfx", "wav", 0);
    };
    AudioSerializer.prototype.serializeXML = function (clip) {
        // XML serialization implementation
        return "";
    };
    AudioSerializer.prototype.deserializeXML = function (data) {
        // XML deserialization implementation
        return new AudioClip_js_1.AudioClip("temp", "temp", "sfx", "wav", 0);
    };
    AudioSerializer.prototype.clone = function () {
        return new AudioSerializer(this.format);
    };
    return AudioSerializer;
}());
exports.AudioSerializer = AudioSerializer;
