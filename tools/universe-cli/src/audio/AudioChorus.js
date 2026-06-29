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
exports.AudioChorus = void 0;
var AudioEffect_js_1 = require("./AudioEffect.js");
var AudioChorus = /** @class */ (function (_super) {
    __extends(AudioChorus, _super);
    function AudioChorus() {
        var _this = _super.call(this, AudioEffect_js_1.EffectType.Chorus) || this;
        _this.rate = 1.5;
        _this.depth = 0.5;
        _this.feedback = 0.25;
        _this.mix = 0.5;
        return _this;
    }
    AudioChorus.prototype.setRate = function (rate) {
        this.rate = Math.max(0.1, Math.min(10, rate));
    };
    AudioChorus.prototype.getRate = function () {
        return this.rate;
    };
    AudioChorus.prototype.setDepth = function (depth) {
        this.depth = Math.max(0, Math.min(1, depth));
    };
    AudioChorus.prototype.getDepth = function () {
        return this.depth;
    };
    AudioChorus.prototype.setFeedback = function (feedback) {
        this.feedback = Math.max(0, Math.min(1, feedback));
    };
    AudioChorus.prototype.getFeedback = function () {
        return this.feedback;
    };
    AudioChorus.prototype.setMix = function (mix) {
        this.mix = Math.max(0, Math.min(1, mix));
    };
    AudioChorus.prototype.getMix = function () {
        return this.mix;
    };
    AudioChorus.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Chorus processing implementation
        return input;
    };
    AudioChorus.prototype.clone = function () {
        var clone = new AudioChorus();
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.rate = this.rate;
        clone.depth = this.depth;
        clone.feedback = this.feedback;
        clone.mix = this.mix;
        return clone;
    };
    return AudioChorus;
}(AudioEffect_js_1.AudioEffect));
exports.AudioChorus = AudioChorus;
