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
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AnimationCompression = exports.CompressionType = void 0;
var AnimationCurve_js_1 = require("./AnimationCurve.js");
var CompressionType;
(function (CompressionType) {
    CompressionType["KeyframeReduction"] = "keyframe_reduction";
    CompressionType["CurveCompression"] = "curve_compression";
    CompressionType["QuaternionCompression"] = "quaternion_compression";
    CompressionType["PositionCompression"] = "position_compression";
    CompressionType["ScaleCompression"] = "scale_compression";
})(CompressionType || (exports.CompressionType = CompressionType = {}));
var AnimationCompression = /** @class */ (function () {
    function AnimationCompression(type) {
        if (type === void 0) { type = CompressionType.KeyframeReduction; }
        this.type = type;
        this.tolerance = 0.01;
        this.maxKeyframes = 100;
    }
    AnimationCompression.prototype.setType = function (type) {
        this.type = type;
    };
    AnimationCompression.prototype.getType = function () {
        return this.type;
    };
    AnimationCompression.prototype.setTolerance = function (tolerance) {
        this.tolerance = Math.max(0, tolerance);
    };
    AnimationCompression.prototype.getTolerance = function () {
        return this.tolerance;
    };
    AnimationCompression.prototype.setMaxKeyframes = function (max) {
        this.maxKeyframes = Math.max(1, max);
    };
    AnimationCompression.prototype.getMaxKeyframes = function () {
        return this.maxKeyframes;
    };
    AnimationCompression.prototype.compress = function (clip) {
        var compressedClip = clip.clone();
        switch (this.type) {
            case CompressionType.KeyframeReduction:
                return this.reduceKeyframes(compressedClip);
            case CompressionType.CurveCompression:
                return this.compressCurves(compressedClip);
            case CompressionType.QuaternionCompression:
                return this.compressQuaternions(compressedClip);
            case CompressionType.PositionCompression:
                return this.compressPositions(compressedClip);
            case CompressionType.ScaleCompression:
                return this.compressScales(compressedClip);
            default:
                return compressedClip;
        }
    };
    AnimationCompression.prototype.reduceKeyframes = function (clip) {
        var curves = clip.getCurves();
        var _loop_1 = function (property, curve) {
            var reducedKeyframes = this_1.reduceCurveKeyframes(curve);
            var newCurve = new AnimationCurve_js_1.AnimationCurve();
            reducedKeyframes.forEach(function (kf) { return newCurve.addKeyframe(kf); });
            clip.removeCurve(property);
            clip.addCurve(property, newCurve);
        };
        var this_1 = this;
        for (var _i = 0, curves_1 = curves; _i < curves_1.length; _i++) {
            var _a = curves_1[_i], property = _a[0], curve = _a[1];
            _loop_1(property, curve);
        }
        return clip;
    };
    AnimationCompression.prototype.reduceCurveKeyframes = function (curve) {
        var keyframes = curve.getKeyframes();
        if (keyframes.length <= 2) {
            return __spreadArray([], keyframes, true);
        }
        var reduced = [keyframes[0]];
        for (var i = 1; i < keyframes.length - 1; i++) {
            var prev = reduced[reduced.length - 1];
            var current = keyframes[i];
            var next = keyframes[i + 1];
            if (!this.isKeyframeRedundant(prev, current, next)) {
                reduced.push(current);
            }
        }
        reduced.push(keyframes[keyframes.length - 1]);
        return reduced;
    };
    AnimationCompression.prototype.isKeyframeRedundant = function (prev, current, next) {
        var interpolated = this.interpolateValue(prev, next, current.time);
        var diff = Math.abs(interpolated - current.value);
        return diff < this.tolerance;
    };
    AnimationCompression.prototype.interpolateValue = function (prev, next, time) {
        var t = (time - prev.time) / (next.time - prev.time);
        return prev.value + (next.value - prev.value) * t;
    };
    AnimationCompression.prototype.compressCurves = function (clip) {
        var curves = clip.getCurves();
        var _loop_2 = function (property, curve) {
            var keyframes = curve.getKeyframes();
            var quantized = this_2.quantizeKeyframes(keyframes);
            var newCurve = new AnimationCurve_js_1.AnimationCurve();
            quantized.forEach(function (kf) { return newCurve.addKeyframe(kf); });
            clip.removeCurve(property);
            clip.addCurve(property, newCurve);
        };
        var this_2 = this;
        for (var _i = 0, curves_2 = curves; _i < curves_2.length; _i++) {
            var _a = curves_2[_i], property = _a[0], curve = _a[1];
            _loop_2(property, curve);
        }
        return clip;
    };
    AnimationCompression.prototype.quantizeKeyframes = function (keyframes) {
        var _this = this;
        return keyframes.map(function (kf) { return (__assign(__assign({}, kf), { value: Math.round(kf.value / _this.tolerance) * _this.tolerance })); });
    };
    AnimationCompression.prototype.compressQuaternions = function (clip) {
        var curves = clip.getCurves();
        var _loop_3 = function (property, curve) {
            if (property.includes("rotation")) {
                var keyframes = curve.getKeyframes();
                var compressed = this_3.compressQuaternionKeyframes(keyframes);
                var newCurve_1 = new AnimationCurve_js_1.AnimationCurve();
                compressed.forEach(function (kf) { return newCurve_1.addKeyframe(kf); });
                clip.removeCurve(property);
                clip.addCurve(property, newCurve_1);
            }
        };
        var this_3 = this;
        for (var _i = 0, curves_3 = curves; _i < curves_3.length; _i++) {
            var _a = curves_3[_i], property = _a[0], curve = _a[1];
            _loop_3(property, curve);
        }
        return clip;
    };
    AnimationCompression.prototype.compressQuaternionKeyframes = function (keyframes) {
        var _this = this;
        return keyframes.map(function (kf) {
            var q = kf.value;
            var smallest = _this.findSmallestQuaternionComponent(q);
            var compressed = _this.dropSmallestComponent(q, smallest);
            return __assign(__assign({}, kf), { value: compressed });
        });
    };
    AnimationCompression.prototype.findSmallestQuaternionComponent = function (q) {
        var components = ["x", "y", "z", "w"];
        var absComponents = components.map(function (c) { return Math.abs(q[c]); });
        var minAbs = Math.min.apply(Math, absComponents);
        return components[absComponents.indexOf(minAbs)];
    };
    AnimationCompression.prototype.dropSmallestComponent = function (q, smallest) {
        var compressed = __assign({}, q);
        delete compressed[smallest];
        return compressed;
    };
    AnimationCompression.prototype.compressPositions = function (clip) {
        var curves = clip.getCurves();
        var _loop_4 = function (property, curve) {
            if (property.includes("position")) {
                var keyframes = curve.getKeyframes();
                var quantized = this_4.quantizeKeyframes(keyframes);
                var newCurve_2 = new AnimationCurve_js_1.AnimationCurve();
                quantized.forEach(function (kf) { return newCurve_2.addKeyframe(kf); });
                clip.removeCurve(property);
                clip.addCurve(property, newCurve_2);
            }
        };
        var this_4 = this;
        for (var _i = 0, curves_4 = curves; _i < curves_4.length; _i++) {
            var _a = curves_4[_i], property = _a[0], curve = _a[1];
            _loop_4(property, curve);
        }
        return clip;
    };
    AnimationCompression.prototype.compressScales = function (clip) {
        var curves = clip.getCurves();
        var _loop_5 = function (property, curve) {
            if (property.includes("scale")) {
                var keyframes = curve.getKeyframes();
                var quantized = this_5.quantizeKeyframes(keyframes);
                var newCurve_3 = new AnimationCurve_js_1.AnimationCurve();
                quantized.forEach(function (kf) { return newCurve_3.addKeyframe(kf); });
                clip.removeCurve(property);
                clip.addCurve(property, newCurve_3);
            }
        };
        var this_5 = this;
        for (var _i = 0, curves_5 = curves; _i < curves_5.length; _i++) {
            var _a = curves_5[_i], property = _a[0], curve = _a[1];
            _loop_5(property, curve);
        }
        return clip;
    };
    AnimationCompression.prototype.clone = function () {
        var clone = new AnimationCompression(this.type);
        clone.tolerance = this.tolerance;
        clone.maxKeyframes = this.maxKeyframes;
        return clone;
    };
    return AnimationCompression;
}());
exports.AnimationCompression = AnimationCompression;
