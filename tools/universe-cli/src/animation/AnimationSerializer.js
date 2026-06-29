"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationSerializer = exports.SerializationFormat = void 0;
var AnimationClip_js_1 = require("./AnimationClip.js");
var AnimationCurve_js_1 = require("./AnimationCurve.js");
var SerializationFormat;
(function (SerializationFormat) {
    SerializationFormat["JSON"] = "json";
    SerializationFormat["Binary"] = "binary";
    SerializationFormat["XML"] = "xml";
    SerializationFormat["Custom"] = "custom";
})(SerializationFormat || (exports.SerializationFormat = SerializationFormat = {}));
var AnimationSerializer = /** @class */ (function () {
    function AnimationSerializer(format) {
        if (format === void 0) { format = SerializationFormat.JSON; }
        this.format = format;
        this.version = "1.0";
    }
    AnimationSerializer.prototype.setFormat = function (format) {
        this.format = format;
    };
    AnimationSerializer.prototype.getFormat = function () {
        return this.format;
    };
    AnimationSerializer.prototype.setVersion = function (version) {
        this.version = version;
    };
    AnimationSerializer.prototype.getVersion = function () {
        return this.version;
    };
    AnimationSerializer.prototype.serialize = function (clip) {
        switch (this.format) {
            case SerializationFormat.JSON:
                return this.serializeToJSON(clip);
            case SerializationFormat.Binary:
                return this.serializeToBinary(clip);
            case SerializationFormat.XML:
                return this.serializeToXML(clip);
            case SerializationFormat.Custom:
                return this.serializeToCustom(clip);
            default:
                return this.serializeToJSON(clip);
        }
    };
    AnimationSerializer.prototype.serializeToJSON = function (clip) {
        var data = {
            version: this.version,
            id: clip.id,
            name: clip.name,
            duration: clip.duration,
            frameRate: clip.getFrameRate(),
            wrapMode: clip.getWrapMode(),
            rootMotion: clip.hasRootMotion(),
            curves: this.serializeCurves(clip.getCurves())
        };
        return JSON.stringify(data, null, 2);
    };
    AnimationSerializer.prototype.serializeCurves = function (curves) {
        var serialized = [];
        for (var _i = 0, curves_1 = curves; _i < curves_1.length; _i++) {
            var _a = curves_1[_i], property = _a[0], curve = _a[1];
            serialized.push({
                property: property,
                type: curve.getType(),
                keyframes: this.serializeKeyframes(curve.getKeyframes())
            });
        }
        return serialized;
    };
    AnimationSerializer.prototype.serializeKeyframes = function (keyframes) {
        return keyframes.map(function (kf) { return ({
            time: kf.time,
            value: kf.value,
            inTangent: kf.inTangent,
            outTangent: kf.outTangent,
            inWeight: kf.inWeight,
            outWeight: kf.outWeight
        }); });
    };
    AnimationSerializer.prototype.serializeToBinary = function (clip) {
        return "";
    };
    AnimationSerializer.prototype.serializeToXML = function (clip) {
        return "";
    };
    AnimationSerializer.prototype.serializeToCustom = function (clip) {
        return "";
    };
    AnimationSerializer.prototype.deserialize = function (data) {
        switch (this.format) {
            case SerializationFormat.JSON:
                return this.deserializeFromJSON(data);
            case SerializationFormat.Binary:
                return this.deserializeFromBinary(data);
            case SerializationFormat.XML:
                return this.deserializeFromXML(data);
            case SerializationFormat.Custom:
                return this.deserializeFromCustom(data);
            default:
                return this.deserializeFromJSON(data);
        }
    };
    AnimationSerializer.prototype.deserializeFromJSON = function (data) {
        try {
            var parsed = JSON.parse(data);
            var clip = new AnimationClip_js_1.AnimationClip(parsed.id || "deserialized", parsed.name || "Animation", parsed.duration || 1);
            if (parsed.frameRate) {
                clip.setFrameRate(parsed.frameRate);
            }
            if (parsed.wrapMode) {
                clip.setWrapMode(parsed.wrapMode);
            }
            if (parsed.rootMotion !== undefined) {
                clip.setRootMotion(parsed.rootMotion);
            }
            if (parsed.curves && Array.isArray(parsed.curves)) {
                for (var _i = 0, _a = parsed.curves; _i < _a.length; _i++) {
                    var curveData = _a[_i];
                    var curve = new AnimationCurve_js_1.AnimationCurve();
                    if (curveData.keyframes && Array.isArray(curveData.keyframes)) {
                        for (var _b = 0, _c = curveData.keyframes; _b < _c.length; _b++) {
                            var kfData = _c[_b];
                            var keyframe = new AnimationCurve_js_1.Keyframe(kfData.time, kfData.value, kfData.inTangent, kfData.outTangent, kfData.inWeight, kfData.outWeight);
                            curve.addKeyframe(keyframe);
                        }
                    }
                    clip.addCurve(curveData.property, curve);
                }
            }
            return clip;
        }
        catch (error) {
            console.error("Failed to deserialize animation:", error);
            return null;
        }
    };
    AnimationSerializer.prototype.deserializeFromBinary = function (data) {
        return null;
    };
    AnimationSerializer.prototype.deserializeFromXML = function (data) {
        return null;
    };
    AnimationSerializer.prototype.deserializeFromCustom = function (data) {
        return null;
    };
    AnimationSerializer.prototype.clone = function () {
        var clone = new AnimationSerializer(this.format);
        clone.version = this.version;
        return clone;
    };
    return AnimationSerializer;
}());
exports.AnimationSerializer = AnimationSerializer;
