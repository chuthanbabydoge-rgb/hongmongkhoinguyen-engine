"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TrackType = exports.AnimationTrack = void 0;
var AnimationTrack = /** @class */ (function () {
    function AnimationTrack(name, path, type) {
        this.curves = new Map();
        this.name = name;
        this.path = path;
        this.type = type;
        this.enabled = true;
    }
    AnimationTrack.prototype.getName = function () {
        return this.name;
    };
    AnimationTrack.prototype.getPath = function () {
        return this.path;
    };
    AnimationTrack.prototype.getType = function () {
        return this.type;
    };
    AnimationTrack.prototype.addCurve = function (property, curve) {
        this.curves.set(property, curve);
    };
    AnimationTrack.prototype.getCurve = function (property) {
        return this.curves.get(property);
    };
    AnimationTrack.prototype.getCurves = function () {
        return new Map(this.curves);
    };
    AnimationTrack.prototype.removeCurve = function (property) {
        this.curves.delete(property);
    };
    AnimationTrack.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AnimationTrack.prototype.isEnabled = function () {
        return this.enabled;
    };
    AnimationTrack.prototype.sample = function (time) {
        if (!this.enabled) {
            return new Map();
        }
        var result = new Map();
        for (var _i = 0, _a = this.curves; _i < _a.length; _i++) {
            var _b = _a[_i], property = _b[0], curve = _b[1];
            var value = curve.evaluate(time);
            result.set(property, value);
        }
        return result;
    };
    AnimationTrack.prototype.clone = function () {
        var clone = new AnimationTrack(this.name, this.path, this.type);
        clone.enabled = this.enabled;
        for (var _i = 0, _a = this.curves; _i < _a.length; _i++) {
            var _b = _a[_i], property = _b[0], curve = _b[1];
            clone.addCurve(property, curve.clone());
        }
        return clone;
    };
    return AnimationTrack;
}());
exports.AnimationTrack = AnimationTrack;
var TrackType;
(function (TrackType) {
    TrackType["Position"] = "position";
    TrackType["Rotation"] = "rotation";
    TrackType["Scale"] = "scale";
    TrackType["Float"] = "float";
    TrackType["Int"] = "int";
    TrackType["Bool"] = "bool";
    TrackType["Vector3"] = "vector3";
    TrackType["Quaternion"] = "quaternion";
    TrackType["Color"] = "color";
    TrackType["Custom"] = "custom";
})(TrackType || (exports.TrackType = TrackType = {}));
