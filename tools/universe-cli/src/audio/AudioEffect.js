"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AudioEffect = exports.EffectType = void 0;
var EffectType;
(function (EffectType) {
    EffectType["Reverb"] = "reverb";
    EffectType["Echo"] = "echo";
    EffectType["Delay"] = "delay";
    EffectType["LowPass"] = "low_pass";
    EffectType["HighPass"] = "high_pass";
    EffectType["BandPass"] = "band_pass";
    EffectType["Distortion"] = "distortion";
    EffectType["Limiter"] = "limiter";
    EffectType["Compressor"] = "compressor";
    EffectType["Equalizer"] = "equalizer";
    EffectType["PitchShift"] = "pitch_shift";
    EffectType["TimeStretch"] = "time_stretch";
    EffectType["Chorus"] = "chorus";
    EffectType["Flanger"] = "flanger";
    EffectType["Phaser"] = "phaser";
})(EffectType || (exports.EffectType = EffectType = {}));
var AudioEffect = /** @class */ (function () {
    function AudioEffect(type) {
        this.type = type;
        this.enabled = true;
        this.wet = 0.5;
        this.dry = 0.5;
        this.parameters = new Map();
    }
    AudioEffect.prototype.setEnabled = function (enabled) {
        this.enabled = enabled;
    };
    AudioEffect.prototype.isEnabled = function () {
        return this.enabled;
    };
    AudioEffect.prototype.setWet = function (wet) {
        this.wet = Math.max(0, Math.min(1, wet));
    };
    AudioEffect.prototype.getWet = function () {
        return this.wet;
    };
    AudioEffect.prototype.setDry = function (dry) {
        this.dry = Math.max(0, Math.min(1, dry));
    };
    AudioEffect.prototype.getDry = function () {
        return this.dry;
    };
    AudioEffect.prototype.setParameter = function (name, value) {
        this.parameters.set(name, value);
    };
    AudioEffect.prototype.getParameter = function (name) {
        return this.parameters.get(name);
    };
    AudioEffect.prototype.getParameters = function () {
        return new Map(this.parameters);
    };
    AudioEffect.prototype.update = function (deltaTime) {
        // Update effect parameters over time
    };
    AudioEffect.prototype.process = function (input) {
        if (!this.enabled) {
            return input;
        }
        // Process audio through effect
        return input;
    };
    AudioEffect.prototype.clone = function () {
        var clone = new AudioEffect(this.type);
        clone.enabled = this.enabled;
        clone.wet = this.wet;
        clone.dry = this.dry;
        clone.parameters = new Map(this.parameters);
        return clone;
    };
    return AudioEffect;
}());
exports.AudioEffect = AudioEffect;
