"use strict";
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
exports.WrapMode = exports.AnimationCurve = exports.Keyframe = exports.CurveType = void 0;
var CurveType;
(function (CurveType) {
    CurveType["Linear"] = "linear";
    CurveType["Constant"] = "constant";
    CurveType["Cubic"] = "cubic";
    CurveType["Step"] = "step";
})(CurveType || (exports.CurveType = CurveType = {}));
var Keyframe = /** @class */ (function () {
    function Keyframe(time, value, inTangent, outTangent, inWeight, outWeight) {
        if (inTangent === void 0) { inTangent = 0; }
        if (outTangent === void 0) { outTangent = 0; }
        if (inWeight === void 0) { inWeight = 0.333; }
        if (outWeight === void 0) { outWeight = 0.333; }
        this.time = time;
        this.value = value;
        this.inTangent = inTangent;
        this.outTangent = outTangent;
        this.inWeight = inWeight;
        this.outWeight = outWeight;
    }
    Keyframe.prototype.clone = function () {
        return new Keyframe(this.time, this.value, this.inTangent, this.outTangent, this.inWeight, this.outWeight);
    };
    return Keyframe;
}());
exports.Keyframe = Keyframe;
var AnimationCurve = /** @class */ (function () {
    function AnimationCurve(type) {
        if (type === void 0) { type = CurveType.Linear; }
        this.keyframes = [];
        this.type = type;
        this.preWrapMode = WrapMode.ClampForever;
        this.postWrapMode = WrapMode.ClampForever;
    }
    AnimationCurve.prototype.addKeyframe = function (keyframe) {
        this.keyframes.push(keyframe);
        this.keyframes.sort(function (a, b) { return a.time - b.time; });
    };
    AnimationCurve.prototype.removeKeyframe = function (index) {
        if (index >= 0 && index < this.keyframes.length) {
            this.keyframes.splice(index, 1);
        }
    };
    AnimationCurve.prototype.getKeyframes = function () {
        return __spreadArray([], this.keyframes, true);
    };
    AnimationCurve.prototype.getKeyframeCount = function () {
        return this.keyframes.length;
    };
    AnimationCurve.prototype.setType = function (type) {
        this.type = type;
    };
    AnimationCurve.prototype.getType = function () {
        return this.type;
    };
    AnimationCurve.prototype.setPreWrapMode = function (mode) {
        this.preWrapMode = mode;
    };
    AnimationCurve.prototype.setPostWrapMode = function (mode) {
        this.postWrapMode = mode;
    };
    AnimationCurve.prototype.evaluate = function (time) {
        if (this.keyframes.length === 0) {
            return 0;
        }
        if (this.keyframes.length === 1) {
            return this.keyframes[0].value;
        }
        if (time <= this.keyframes[0].time) {
            return this.evaluateWrapMode(time, this.preWrapMode, true);
        }
        if (time >= this.keyframes[this.keyframes.length - 1].time) {
            return this.evaluateWrapMode(time, this.postWrapMode, false);
        }
        return this.evaluateBetweenKeyframes(time);
    };
    AnimationCurve.prototype.evaluateWrapMode = function (time, mode, isPre) {
        var edgeKeyframe = isPre ? this.keyframes[0] : this.keyframes[this.keyframes.length - 1];
        switch (mode) {
            case WrapMode.Once:
                return edgeKeyframe.value;
            case WrapMode.Loop:
                var duration = this.keyframes[this.keyframes.length - 1].time - this.keyframes[0].time;
                if (duration === 0)
                    return edgeKeyframe.value;
                var loopedTime = ((time - this.keyframes[0].time) % duration + duration) % duration + this.keyframes[0].time;
                return this.evaluateBetweenKeyframes(loopedTime);
            case WrapMode.PingPong:
                var pingDuration = this.keyframes[this.keyframes.length - 1].time - this.keyframes[0].time;
                if (pingDuration === 0)
                    return edgeKeyframe.value;
                var pingTime = ((time - this.keyframes[0].time) % (pingDuration * 2) + pingDuration * 2) % (pingDuration * 2) + this.keyframes[0].time;
                var effectiveTime = pingTime > pingDuration + this.keyframes[0].time
                    ? pingDuration * 2 - pingTime + this.keyframes[0].time * 2
                    : pingTime;
                return this.evaluateBetweenKeyframes(effectiveTime);
            case WrapMode.ClampForever:
            case WrapMode.Default:
            default:
                return edgeKeyframe.value;
        }
    };
    AnimationCurve.prototype.evaluateBetweenKeyframes = function (time) {
        for (var i = 0; i < this.keyframes.length - 1; i++) {
            if (time >= this.keyframes[i].time && time <= this.keyframes[i + 1].time) {
                return this.interpolate(this.keyframes[i], this.keyframes[i + 1], time);
            }
        }
        return this.keyframes[this.keyframes.length - 1].value;
    };
    AnimationCurve.prototype.interpolate = function (k1, k2, time) {
        var t = (time - k1.time) / (k2.time - k1.time);
        switch (this.type) {
            case CurveType.Linear:
                return this.linearInterpolate(k1, k2, t);
            case CurveType.Constant:
                return k1.value;
            case CurveType.Cubic:
                return this.cubicInterpolate(k1, k2, t);
            case CurveType.Step:
                return t < 0.5 ? k1.value : k2.value;
            default:
                return this.linearInterpolate(k1, k2, t);
        }
    };
    AnimationCurve.prototype.linearInterpolate = function (k1, k2, t) {
        return k1.value + (k2.value - k1.value) * t;
    };
    AnimationCurve.prototype.cubicInterpolate = function (k1, k2, t) {
        var t2 = t * t;
        var t3 = t2 * t;
        var h1 = 2 * t3 - 3 * t2 + 1;
        var h2 = -2 * t3 + 3 * t2;
        var h3 = t3 - 2 * t2 + t;
        var h4 = t3 - t2;
        var m1 = k1.outTangent * (k2.time - k1.time);
        var m2 = k2.inTangent * (k2.time - k1.time);
        return h1 * k1.value + h2 * k2.value + h3 * m1 + h4 * m2;
    };
    AnimationCurve.prototype.clone = function () {
        var clone = new AnimationCurve(this.type);
        clone.preWrapMode = this.preWrapMode;
        clone.postWrapMode = this.postWrapMode;
        for (var _i = 0, _a = this.keyframes; _i < _a.length; _i++) {
            var keyframe = _a[_i];
            clone.addKeyframe(keyframe.clone());
        }
        return clone;
    };
    return AnimationCurve;
}());
exports.AnimationCurve = AnimationCurve;
var WrapMode;
(function (WrapMode) {
    WrapMode["Once"] = "once";
    WrapMode["Loop"] = "loop";
    WrapMode["PingPong"] = "ping_pong";
    WrapMode["ClampForever"] = "clamp_forever";
    WrapMode["Default"] = "default";
})(WrapMode || (exports.WrapMode = WrapMode = {}));
