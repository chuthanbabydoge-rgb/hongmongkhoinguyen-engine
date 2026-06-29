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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioReverb = void 0;
var AudioEffect_js_1 = require("./AudioEffect.js");
var AudioReverb = /** @class */ (function (_super) {
    __extends(AudioReverb, _super);
    function AudioReverb() {
        var _this = _super.call(this, AudioEffect_js_1.EffectType.Reverb) || this;
        _this.roomSize = 0.5;
        _this.damping = 0.5;
        _this.wetLevel = 0.3;
        _this.dryLevel = 0.7;
        _this.width = 1.0;
        _this.freezeMode = false;
        return _this;
    }
    AudioReverb.prototype.setRoomSize = function (size) {
        this.roomSize = Math.max(0, Math.min(1, size));
    };
    AudioReverb.prototype.getRoomSize = function () {
        return this.roomSize;
    };
    AudioReverb.prototype.setDamping = function (damping) {
        this.damping = Math.max(0, Math.min(1, damping));
    };
    AudioReverb.prototype.getDamping = function () {
        return this.damping;
    };
    AudioReverb.prototype.setWetLevel = function (level) {
        this.wetLevel = Math.max(0, Math.min(1, level));
    };
    AudioReverb.prototype.getWetLevel = function () {
        return this.wetLevel;
    };
    AudioReverb.prototype.setDryLevel = function (level) {
        this.dryLevel = Math.max(0, Math.min(1, level));
    };
    AudioReverb.prototype.getDryLevel = function () {
        return this.dryLevel;
    };
    AudioReverb.prototype.setWidth = function (width) {
        this.width = Math.max(0, Math.min(1, width));
    };
    AudioReverb.prototype.getWidth = function () {
        return this.width;
    };
    AudioReverb.prototype.setFreezeMode = function (freeze) {
        this.freezeMode = freeze;
    };
    AudioReverb.prototype.isFreezeMode = function () {
        return this.freezeMode;
    };
    AudioReverb.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Reverb processing implementation
        return input;
    };
    AudioReverb.prototype.clone = function () {
        var clone = new AudioReverb();
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.roomSize = this.roomSize;
        clone.damping = this.damping;
        clone.wetLevel = this.wetLevel;
        clone.dryLevel = this.dryLevel;
        clone.width = this.width;
        clone.freezeMode = this.freezeMode;
        return clone;
    };
    return AudioReverb;
}(AudioEffect_js_1.AudioEffect));
exports.AudioReverb = AudioReverb;
