"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.WrapMode = exports.AnimationClip = void 0;
var Animation_js_1 = require("./Animation.js");
var AnimationClip = /** @class */ (function (_super) {
    __extends(AnimationClip, _super);
    function AnimationClip(id, name, duration, frameRate, wrapMode) {
        if (frameRate === void 0) { frameRate = 30; }
        if (wrapMode === void 0) { wrapMode = WrapMode.Loop; }
        var _this = _super.call(this, id, name, Animation_js_1.AnimationType.Clip, duration) || this;
        _this.curves = new Map();
        _this.events = [];
        _this.avatarMask = null;
        _this.frameRate = frameRate;
        _this.wrapMode = wrapMode;
        _this.rootMotion = false;
        return _this;
    }
    AnimationClip.prototype.addCurve = function (property, curve) {
        this.curves.set(property, curve);
    };
    AnimationClip.prototype.getCurve = function (property) {
        return this.curves.get(property);
    };
    AnimationClip.prototype.getCurves = function () {
        return new Map(this.curves);
    };
    AnimationClip.prototype.removeCurve = function (property) {
        this.curves.delete(property);
    };
    AnimationClip.prototype.addEvent = function (event) {
        this.events.push(event);
    };
    AnimationClip.prototype.getEvents = function () {
        return __spreadArray([], this.events, true);
    };
    AnimationClip.prototype.removeEvent = function (event) {
        var index = this.events.indexOf(event);
        if (index !== -1) {
            this.events.splice(index, 1);
        }
    };
    AnimationClip.prototype.getEventsAtTime = function (time) {
        return this.events.filter(function (e) { return Math.abs(e.time - time) < 0.016; });
    };
    AnimationClip.prototype.setFrameRate = function (frameRate) {
        this.frameRate = Math.max(1, frameRate);
    };
    AnimationClip.prototype.getFrameRate = function () {
        return this.frameRate;
    };
    AnimationClip.prototype.setWrapMode = function (wrapMode) {
        this.wrapMode = wrapMode;
    };
    AnimationClip.prototype.getWrapMode = function () {
        return this.wrapMode;
    };
    AnimationClip.prototype.setRootMotion = function (enabled) {
        this.rootMotion = enabled;
    };
    AnimationClip.prototype.hasRootMotion = function () {
        return this.rootMotion;
    };
    AnimationClip.prototype.setAvatarMask = function (mask) {
        this.avatarMask = mask;
    };
    AnimationClip.prototype.getAvatarMask = function () {
        return this.avatarMask;
    };
    AnimationClip.prototype.sample = function (time) {
        var result = new Map();
        for (var _i = 0, _a = this.curves; _i < _a.length; _i++) {
            var _b = _a[_i], property = _b[0], curve = _b[1];
            var value = curve.evaluate(time);
            if (typeof value === "number") {
                result.set(property, value);
            }
        }
        return result;
    };
    AnimationClip.prototype.clone = function () {
        var clone = new AnimationClip(this.id, this.name, this.duration, this.frameRate, this.wrapMode);
        clone.state = this.state;
        clone.speed = this.speed;
        clone.weight = this.weight;
        clone.loop = this.loop;
        clone.priority = this.priority;
        clone.rootMotion = this.rootMotion;
        clone.avatarMask = this.avatarMask;
        clone.events = this.events.map(function (e) { return e.clone(); });
        for (var _i = 0, _a = this.curves; _i < _a.length; _i++) {
            var _b = _a[_i], property = _b[0], curve = _b[1];
            clone.addCurve(property, curve.clone());
        }
        return clone;
    };
    return AnimationClip;
}(Animation_js_1.Animation));
exports.AnimationClip = AnimationClip;
var WrapMode;
(function (WrapMode) {
    WrapMode["Once"] = "once";
    WrapMode["Loop"] = "loop";
    WrapMode["PingPong"] = "ping_pong";
    WrapMode["ClampForever"] = "clamp_forever";
    WrapMode["Default"] = "default";
})(WrapMode || (exports.WrapMode = WrapMode = {}));
