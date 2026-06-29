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
exports.AudioEcho = void 0;
var AudioEffect_js_1 = require("./AudioEffect.js");
var AudioEcho = /** @class */ (function (_super) {
    __extends(AudioEcho, _super);
    function AudioEcho() {
        var _this = _super.call(this, AudioEffect_js_1.EffectType.Echo) || this;
        _this.delay = 0.5;
        _this.decay = 0.5;
        _this.feedback = 0.5;
        return _this;
    }
    AudioEcho.prototype.setDelay = function (delay) {
        this.delay = Math.max(0, Math.min(2, delay));
    };
    AudioEcho.prototype.getDelay = function () {
        return this.delay;
    };
    AudioEcho.prototype.setDecay = function (decay) {
        this.decay = Math.max(0, Math.min(1, decay));
    };
    AudioEcho.prototype.getDecay = function () {
        return this.decay;
    };
    AudioEcho.prototype.setFeedback = function (feedback) {
        this.feedback = Math.max(0, Math.min(1, feedback));
    };
    AudioEcho.prototype.getFeedback = function () {
        return this.feedback;
    };
    AudioEcho.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Echo processing implementation
        return input;
    };
    AudioEcho.prototype.clone = function () {
        var clone = new AudioEcho();
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.delay = this.delay;
        clone.decay = this.decay;
        clone.feedback = this.feedback;
        return clone;
    };
    return AudioEcho;
}(AudioEffect_js_1.AudioEffect));
exports.AudioEcho = AudioEcho;
