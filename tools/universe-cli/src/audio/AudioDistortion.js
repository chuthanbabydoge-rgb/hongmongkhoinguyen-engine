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
exports.AudioDistortion = void 0;
var AudioEffect_js_1 = require("./AudioEffect.js");
var AudioDistortion = /** @class */ (function (_super) {
    __extends(AudioDistortion, _super);
    function AudioDistortion() {
        var _this = _super.call(this, AudioEffect_js_1.EffectType.Distortion) || this;
        _this.distortionType = "hard";
        _this.level = 0.5;
        return _this;
    }
    AudioDistortion.prototype.setType = function (type) {
        this.distortionType = type;
    };
    AudioDistortion.prototype.getType = function () {
        return this.distortionType;
    };
    AudioDistortion.prototype.setLevel = function (level) {
        this.level = Math.max(0, Math.min(1, level));
    };
    AudioDistortion.prototype.getLevel = function () {
        return this.level;
    };
    AudioDistortion.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Distortion processing implementation
        return input;
    };
    AudioDistortion.prototype.clone = function () {
        var clone = new AudioDistortion();
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.level = this.level;
        clone.distortionType = this.distortionType;
        return clone;
    };
    return AudioDistortion;
}(AudioEffect_js_1.AudioEffect));
exports.AudioDistortion = AudioDistortion;
